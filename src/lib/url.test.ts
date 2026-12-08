import assert from "node:assert/strict";
import test from "node:test";
import { absoluteUrl, normalizePagePath, pageUrl } from "./url";

test("normalizePagePath enforces a trailing slash for page routes", () => {
  assert.equal(normalizePagePath("/lahijan/drain-cleaning"), "/lahijan/drain-cleaning/");
  assert.equal(normalizePagePath("/lahijan/drain-cleaning/"), "/lahijan/drain-cleaning/");
  assert.equal(normalizePagePath("/"), "/");
  assert.equal(normalizePagePath(""), "/");
});

test("normalizePagePath keeps file paths and query/hash suffixes intact", () => {
  assert.equal(normalizePagePath("/sitemap.xml"), "/sitemap.xml");
  assert.equal(normalizePagePath("/og/og-default.jpg"), "/og/og-default.jpg");
  assert.equal(normalizePagePath("/contact?city=lahijan"), "/contact/?city=lahijan");
});

test("pageUrl builds a canonical page URL with trailing slash", () => {
  assert.equal(
    pageUrl("/lahijan/drain-cleaning"),
    "https://looleyar.ir/lahijan/drain-cleaning/",
  );
  assert.equal(absoluteUrl("/logo.png"), "https://looleyar.ir/logo.png");
});
