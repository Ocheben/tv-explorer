const namedEntities: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
};

const decodeEntities = (input: string): string =>
  input.replace(/&(#\d+|#x[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, entity) => {
    if (entity.startsWith('#x')) {
      const codePoint = Number.parseInt(entity.slice(2), 16);
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : match;
    }

    if (entity.startsWith('#')) {
      const codePoint = Number.parseInt(entity.slice(1), 10);
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : match;
    }

    return namedEntities[entity] ?? match;
  });

export function sanitizeHtml(value: string | null | undefined): string | undefined {
  if (!value) return undefined;

  const withoutTags = value.replace(/<[^>]*>/g, ' ');
  const decoded = decodeEntities(withoutTags);
  const normalized = decoded.replace(/\s+/g, ' ').trim();

  return normalized || undefined;
}
