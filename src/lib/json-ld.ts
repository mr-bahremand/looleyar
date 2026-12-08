const ESCAPES: Record<string, string> = {
  "<": "\\u003c",
  ">": "\\u003e",
  "&": "\\u0026",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029",
};

/**
 * Safe serializer for `application/ld+json` payloads.
 *
 * `JSON.stringify` leaves `<` untouched, so a value containing `</script>` can
 * break out of the script element. Escaping the HTML-significant characters
 * keeps the JSON valid while making the output inert inside a `<script>` tag.
 */
export function serializeJsonLd(data: unknown): string {
  const json = JSON.stringify(data);
  if (json === undefined) return "";
  return json.replace(/[<>&\u2028\u2029]/g, (char) => ESCAPES[char] ?? char);
}
