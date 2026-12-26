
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

  if (!cleanedText) {
    return [];
  }

  const chunks: string[] = [];
  let start = 0;

  while (start < cleanedText.length) {
    let end = Math.min(
      start + chunkSize,
      cleanedText.length
    );

    if (end < cleanedText.length) {
      const searchStart = start + Math.floor(chunkSize * 0.7);

      const paragraphBreak = cleanedText.lastIndexOf(
        "\n\n",
        end
      );

      const sentenceBreak = cleanedText.lastIndexOf(
        ". ",
        end
      );

      const spaceBreak = cleanedText.lastIndexOf(
        " ",
        end
      );

      const bestBreak = Math.max(
        paragraphBreak,
        sentenceBreak > searchStart ? sentenceBreak + 1 : -1,
        spaceBreak
      );

      if (bestBreak > searchStart) {
        end = bestBreak;
      }
    }

    const chunk = cleanedText.slice(start, end).trim();

    if (chunk) {
      chunks.push(chunk);
    }

    if (end >= cleanedText.length) {
      break;
    }

    const targetStart = end - overlap;

    // Move start to the beginning of a word
    const previousSpace = cleanedText.lastIndexOf(
      " ",
      targetStart
    );

    const previousNewline = cleanedText.lastIndexOf(
      "\n",
      targetStart
    );

    start = Math.max(previousSpace, previousNewline) + 1;

    if (start <= chunks.length - 1) {
      throw new Error("Chunking failed to advance");
    }
  }

  return chunks;
}
