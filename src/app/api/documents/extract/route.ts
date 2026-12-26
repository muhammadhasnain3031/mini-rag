import "pdf-parse/worker";

import { PDFParse } from "pdf-parse";
import { chunkText } from "@/lib/chunk-text";
import { storeDocumentChunks } from "@/lib/document-store";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

export async function POST(request: Request) {
  try {
    // 1. Receive uploaded file
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return Response.json(
        { error: "Please upload a PDF file." },
        { status: 400 }
      );
    }

    // 2. Validate file size
    if (file.size === 0) {
      return Response.json(
        { error: "Uploaded file is empty." },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return Response.json(
        { error: "File size must not exceed 10 MB." },
        { status: 413 }
      );
    }

    // 3. Convert uploaded file into bytes
    const bytes = new Uint8Array(await file.arrayBuffer());

    // 4. Check PDF signature
    const header = new TextDecoder().decode(bytes.slice(0, 1024));

    if (!header.includes("%PDF-")) {
      return Response.json(
        { error: "Invalid PDF file." },
        { status: 415 }
      );
    }

    // 5. Initialize PDF parser
    const parser = new PDFParse({ data: bytes });

    let extractedText = "";
    let chunks: string[] = [];

    try {
      // 6. Extract PDF text
      const result = await parser.getText();

      extractedText = result.text.trim();

      // 7. Divide extracted text into chunks
      chunks = chunkText(extractedText);
    } finally {
      // 8. Release parser resources
      await parser.destroy();
    }

    // 9. Handle scanned or empty PDFs
    if (!extractedText || chunks.length === 0) {
      return Response.json(
        {
          error:
            "No readable text found. This may be a scanned PDF. OCR is not implemented yet.",
        },
        { status: 422 }
      );
    }

    // 10. Generate embeddings and store chunks in ChromaDB
    const storage = await storeDocumentChunks({
      fileName: file.name,
      fileBytes: bytes,
      chunks,
    });

    // 11. Return extraction and indexing results
    return Response.json({
      success: true,
      message: "PDF extracted and indexed successfully.",

      fileName: file.name,
      sizeBytes: file.size,
      characterCount: extractedText.length,

      totalChunks: chunks.length,

      documentId: storage.documentId,
      storedChunks: storage.storedChunks,
      collection: storage.collection,

      chunks,
      text: extractedText,
    });
  } catch (error: unknown) {
    console.error("PDF processing failed:", error);

    const message =
      error instanceof Error
        ? error.message
        : "Unexpected PDF processing error.";

    return Response.json(
      { error: message },
      { status: 500 }
    );
  }
}