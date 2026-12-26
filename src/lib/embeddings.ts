type EmbeddingTask = "retrieval.query" | "retrieval.passage";

type JinaResponse = {
  data?: {
    embedding?: number[];
    index?: number;
  }[];
  detail?: string;
  message?: string;
};

const MODEL_ID = "jina-embeddings-v5-text-small";
const EMBEDDING_DIMENSIONS = 1024;

export async function embedTexts(
  texts: string[],
  task: EmbeddingTask = "retrieval.passage"
): Promise<number[][]> {
  if (texts.length === 0) {
    return [];
  }

  const cleanTexts = texts.map((text) => text.trim());

  if (cleanTexts.some((text) => !text)) {
    throw new Error("Text array cannot contain empty strings.");
  }

  const apiKey = process.env.JINA_API_KEY;

  if (!apiKey) {
    throw new Error("JINA_API_KEY is missing from .env.local");
  }

  const response = await fetch("https://api.jina.ai/v1/embeddings", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL_ID,
      task,
      input: cleanTexts,
      normalized: true,
    }),
  });

  const data = (await response.json().catch(() => null)) as
    | JinaResponse
    | null;

  if (!response.ok) {
    throw new Error(
      data?.detail ||
        data?.message ||
        `Jina API failed with status ${response.status}`
    );
  }

  if (!data?.data || data.data.length !== cleanTexts.length) {
    throw new Error("Embedding response count does not match input count.");
  }

  const embeddings: number[][] = new Array(cleanTexts.length);

  data.data.forEach((item, fallbackIndex) => {
    const index = item.index ?? fallbackIndex;
    const embedding = item.embedding;

    if (
      index < 0 ||
      index >= cleanTexts.length ||
      !Number.isInteger(index)
    ) {
      throw new Error("Invalid embedding response index.");
    }

    if (!embedding || embedding.length !== EMBEDDING_DIMENSIONS) {
      throw new Error("Invalid embedding dimensions.");
    }

    if (!embedding.every(Number.isFinite)) {
      throw new Error("Embedding contains invalid numerical values.");
    }

    embeddings[index] = embedding;
  });

  if (embeddings.some((embedding) => !embedding)) {
    throw new Error("Some embeddings are missing from the response.");
  }

  return embeddings;
}

// Single-text helper for user queries and existing tests.
export async function embedText(
  text: string,
  task: EmbeddingTask = "retrieval.passage"
): Promise<number[]> {
  const embeddings = await embedTexts([text], task);

  return embeddings[0];
}