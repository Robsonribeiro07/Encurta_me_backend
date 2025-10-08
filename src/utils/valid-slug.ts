export function isValidSlug(slug: string) {
  return /^[a-zA-Z0-9_-]+$/.test(slug)
}
