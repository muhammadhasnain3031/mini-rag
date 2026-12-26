
type ChunkOptions = {
  chunkSize?: number;
  overlap?: number;
};

export function chunkText(
  text: string,
  options: ChunkOptions = {}
): string[] {
  const chunkSize = options.chunkSize ?? 800;
  const overlap = options.overlap ?? 150;

  if (
    chunkSize <= 0 ||
    overlap < 0 ||
    overlap >= chunkSize
  ) {
    throw new Error("Invalid chunk size or overlap");
  }

  const cleanedText = text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  if (!cleanedText) return [];

  const chunks: string[] = [];
  let start = 0;

  while (start < cleanedText.length) {
    let end = Math.min(start + chunkSize, cleanedText.length);

    if (end < cleanedText.length) {
      const searchStart = start + Math.floor(chunkSize * 0.7);

      const boundary = cleanedText.lastIndexOf(" ", end);

      if (boundary > searchStart) {
        end = boundary;
      }
    }

    const chunk = cleanedText.slice(start, end).trim();

    if (chunk) {
      chunks.push(chunk);
    }

    if (end >= cleanedText.length) break;

    const targetStart = end - overlap;

    // Move forward to the next word boundary
    const nextBoundary = cleanedText.indexOf(" ", targetStart);

    if (nextBoundary === -1) break;

    start = nextBoundary + 1;

    if (start <= end - overlap) {
      throw new Error("Unable to advance chunk boundary");
    }
  }

  return chunks;
}
