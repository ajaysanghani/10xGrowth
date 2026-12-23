/** Serialises JSON-LD for a <script> tag, escaping "<" so content can't close the tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
