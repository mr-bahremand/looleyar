/**
 * Validation at the CMS boundary. A malformed editor/test record must never
 * turn into public pages, sitemap URLs or JSON-LD, so the site only trusts
 * service records that look like real content.
 */

const LATIN_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PERSIAN_TEXT = /[\u0600-\u06FF]/;

export function isValidServiceSlug(slug: string): boolean {
  return LATIN_SLUG.test(slug);
}

export function isPublishableService(input: {
  slug: string;
  name: string;
  description: string;
}): boolean {
  return (
    isValidServiceSlug(input.slug) &&
    PERSIAN_TEXT.test(input.name) &&
    input.name.trim().length >= 2 &&
    input.description.trim().length >= 20
  );
}
