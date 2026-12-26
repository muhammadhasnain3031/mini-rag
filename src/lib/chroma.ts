import { ChromaClient } from "chromadb";

let chromaClient: ChromaClient | null = null;

export function getChromaClient(): ChromaClient {
  if (!chromaClient) {
    chromaClient = new ChromaClient({
      host: "127.0.0.1",
      port: 8000,
      ssl: false,
    });
  }

  return chromaClient;
}