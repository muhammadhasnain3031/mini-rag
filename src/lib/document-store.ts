import { createHash } from "node:crypto";

import { getChromaClient } from "./chroma";
import { embedTexts } from "./embeddings";

const COLLECTION_NAME = "mini_rag_documents";
const BATCH_SIZE = 32;

type StoreDocumentInput = {
  fileName: string;
  fileBytes: Uint8Array;
  chunks: string[];
};

export async function storeDocumentChunks({
  fileName,
  fileBytes,
  chunks,
}: StoreDocumentInput) {
  if (chunks.length === 0) {
    throw new Error("No chunks available to store.");
  }

  // 1. Generate a stable document ID using file content.
  const documentId = createHash("sha256")
    .update(fileBytes)
    .digest("hex");

  // 2. Connect to ChromaDB.
  const chroma = getChromaClient();

  const collection = await chroma.getOrCreateCollection({
    name: COLLECTION_NAME,
  });

  let storedChunks = 0;

  const uploadedAt = new Date().toISOString();

  // 3. Process chunks in batches.
  for (let start = 0; start < chunks.length; start += BATCH_SIZE) {
    const batch = chunks.slice(start, start + BATCH_SIZE);

    // 4. Generate embeddings using Jina AI.
    const embeddings = await embedTexts(
      batch,
      "retrieval.passage"
    );

    // 5. Generate unique IDs for every chunk.
    const ids = batch.map(
      (_, index) => `${documentId}:chunk:${start + index}`
    );

    // 6. Attach metadata to every chunk.
    const metadatas = batch.map((_, index) => ({
      documentId,
      fileName,
      chunkIndex: start + index,
      totalChunks: chunks.length,
      uploadedAt,
    }));

    // 7. Store vectors, text and metadata.
    await collection.upsert({
      ids,
      embeddings,
      documents: batch,
      metadatas,
    });

    storedChunks += batch.length;
  }

  return {
    documentId,
    fileName,
    totalChunks: chunks.length,
    storedChunks,
    collection: COLLECTION_NAME,
  };
}