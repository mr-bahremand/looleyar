import assert from "node:assert/strict";
import test from "node:test";
import { serializeJsonLd } from "./json-ld";

test("serializeJsonLd escapes script-breaking characters", () => {
  const serialized = serializeJsonLd({
    name: "x</script><script>alert(1)</script>",
    note: "a&b",
    dir: "rtl>",
  });

  assert.ok(!serialized.includes("</script"));
  assert.ok(!serialized.includes("<script"));
  assert.ok(serialized.includes("\\u003c/script\\u003e"));
  assert.ok(serialized.includes("\\u0026"));
  assert.ok(serialized.includes("\\u003e"));
});

test("serializeJsonLd round-trips normal JSON data", () => {
  const data = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: "لوله یار",
    url: "https://looleyar.ir/",
  };

  const parsed = JSON.parse(
    serializeJsonLd(data)
      .replace(/\\u003c/g, "<")
      .replace(/\\u003e/g, ">")
      .replace(/\\u0026/g, "&")
      .replace(/\\u2028/g, "\u2028")
      .replace(/\\u2029/g, "\u2029"),
  ) as typeof data;

  assert.deepEqual(parsed, data);
});
