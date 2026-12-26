import { embedText } from "@/lib/embeddings";
import { getChromaClient } from "@/lib/chroma";
import { connection } from "next/server";

const COLLECTION_NAME = "mini_rag_documents";
const TOP_K = 3;

export async function GET(request: Request) {
    await connection();
  try {
    // 1. Read search query from URL
    const url = new URL(request.url);
    const query = url.searchParams.get("q")?.trim();

    if (!query) {
      return Response.json(
        { error: "Please provide a search query using ?q=" },
        { status: 400 }
      );
    }

    if (query.length > 2000) {
      return Response.json(
        { error: "Search query cannot exceed 2000 characters." },
        { status: 400 }
      );
    }

    // 2. Convert user question into an embedding
    const queryEmbedding = await embedText(
      query,
      "retrieval.query"
    );

    // 3. Connect to ChromaDB
    const chroma = getChromaClient();

    const collection = await chroma.getCollection({
      name: COLLECTION_NAME,
    });

    // 4. Find the most similar document chunks
    const results = await collection.query({
      queryEmbeddings: [queryEmbedding],
      nResults: TOP_K,
      include: ["documents", "metadatas", "distances"],
    });

    // 5. Prepare readable results
    const ids = results.ids[0] ?? [];
    const documents = results.documents?.[0] ?? [];
    const metadatas = results.metadatas?.[0] ?? [];
    const distances = results.distances?.[0] ?? [];

    const matches = ids.map((id, index) => ({
      id,
      content: documents[index] ?? "",
      metadata: metadatas[index] ?? null,
      distance: distances[index] ?? null,
    }));

    return Response.json({
      success: true,
      query,
      totalMatches: matches.length,
      matches,
    });
  } catch (error: unknown) {
    console.error("Semantic search failed:", error);

    return Response.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Semantic search failed.",
      },
      { status: 500 }
    );
  }
}