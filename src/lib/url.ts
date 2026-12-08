import { site } from "./site";

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${normalized}`;
}

/**
 * The site runs with `trailingSlash: true`, so every crawlable page URL must end
 * with `/`. Asset paths (files with an extension) and already-absolute URLs are
 * left untouched.
 */
export function normalizePagePath(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const [pathname = "", ...suffixParts] = path.split(/(?=[?#])/);
  const suffix = suffixParts.join("");
  if (pathname === "/" || pathname === "") return `/${suffix}`;
  if (/\.[a-zA-Z0-9]{2,5}$/.test(pathname)) return `${pathname}${suffix}`;
  return `${pathname.replace(/\/+$/, "")}/${suffix}`;
}

/** Absolute URL for a crawlable page, normalized to the canonical form. */
export function pageUrl(path: string): string {
  return absoluteUrl(normalizePagePath(path));
}
