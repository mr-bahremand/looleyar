import assert from "node:assert/strict";
import test from "node:test";
import { buildMetadata } from "./seo";
import { site } from "./site";

test("buildMetadata emits a canonical page URL with a trailing slash", () => {
  const metadata = buildMetadata({
    title: "لوله بازکنی لاهیجان",
    description: "توضیح",
    path: "/lahijan/drain-cleaning",
  });

  assert.deepEqual(metadata.alternates?.canonical, `${site.url}/lahijan/drain-cleaning/`);
  assert.deepEqual(metadata.openGraph?.url, `${site.url}/lahijan/drain-cleaning/`);
});

test("buildMetadata respects noindex and absoluteTitle", () => {
  const metadata = buildMetadata({
    title: "صفحه آزمایشی",
    description: "توضیح",
    path: "/test",
    noindex: true,
    absoluteTitle: true,
  });

  const robots = metadata.robots as { index?: boolean; follow?: boolean };
  assert.equal(robots.index, false);
  assert.equal(robots.follow, false);
  assert.deepEqual(metadata.title, { absolute: "صفحه آزمایشی" });
});

test("buildMetadata keeps article Open Graph fields", () => {
  const metadata = buildMetadata({
    title: "مقاله",
    description: "توضیح",
    path: "/blog/test",
    type: "article",
    publishedTime: "2026-01-01T00:00:00.000Z",
    modifiedTime: "2026-01-02T00:00:00.000Z",
    authors: ["نویسنده"],
    section: "نکات",
  });

  const openGraph = metadata.openGraph as {
    type?: string;
    publishedTime?: string;
    modifiedTime?: string;
    authors?: string[];
    section?: string;
  };
  assert.equal(openGraph.type, "article");
  assert.equal(openGraph.publishedTime, "2026-01-01T00:00:00.000Z");
  assert.deepEqual(openGraph.authors, ["نویسنده"]);
  assert.equal(openGraph.section, "نکات");
});
