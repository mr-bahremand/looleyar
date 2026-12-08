import assert from "node:assert/strict";
import test from "node:test";
import { isPublishableService, isValidServiceSlug } from "./content-guards";

test("isValidServiceSlug accepts latin kebab-case slugs only", () => {
  assert.equal(isValidServiceSlug("drain-cleaning"), true);
  assert.equal(isValidServiceSlug("sewer-pipe-unclogging"), true);
  assert.equal(isValidServiceSlug("CRM_Kbrdy"), false);
  assert.equal(isValidServiceSlug("لوله-بازکنی"), false);
  assert.equal(isValidServiceSlug(""), false);
});

test("isPublishableService rejects junk/test records", () => {
  assert.equal(
    isPublishableService({
      slug: "CRM_Kbrdy",
      name: "طسشطسش",
      description: "تست",
    }),
    false,
  );

  assert.equal(
    isPublishableService({
      slug: "drain-cleaning",
      name: "لوله بازکنی",
      description: "خدمت لوله بازکنی با دستگاه فنر برقی و تضمین باز شدن مسیر.",
    }),
    true,
  );
});
