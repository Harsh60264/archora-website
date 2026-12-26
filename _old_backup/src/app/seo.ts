const MIN_META_DESCRIPTION_LENGTH = 150;

export function enrichMetaDescription(description: string, context: string): string {
  const normalizedDescription = description.trim();
  if (normalizedDescription.length >= MIN_META_DESCRIPTION_LENGTH) {
    return normalizedDescription;
  }

  const enrichedDescription = `${normalizedDescription} ${context.trim()}`;
  if (enrichedDescription.length < MIN_META_DESCRIPTION_LENGTH) {
    throw new Error("SEO description context must bring the description to at least 150 characters.");
  }

  return enrichedDescription;
}
