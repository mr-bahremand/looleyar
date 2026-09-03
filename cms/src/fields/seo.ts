import type { Field } from "payload";

export const seoField: Field = {
  name: "seo",
  type: "group",
  label: "SEO Metadata",
  interfaceName: "SeoField",
  fields: [
    {
      name: "title",
      type: "text",
      label: "Meta Title",
      admin: { description: "عنوان متای این صفحه" },
    },
    {
      name: "description",
      type: "textarea",
      label: "Meta Description",
      admin: { description: "توضیح متا برای نتایج جستجو" },
    },
    {
      name: "keywords",
      type: "array",
      label: "Keywords",
      fields: [{ name: "keyword", type: "text" }],
    },
  ],
};

export const faqField: Field = {
  name: "faqs",
  type: "array",
  label: "FAQs",
  minRows: 0,
  fields: [
    {
      name: "question",
      type: "text",
      required: true,
    },
    {
      name: "answer",
      type: "textarea",
      required: true,
    },
  ],
};

function formatSlug(value: string): string {
  return value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[\s]+/g, "-")
    .replace(/[^\w\u0600-\u06FF-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export const slugField: Field = {
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: { position: "sidebar", description: "آدرس یکتا بدون اسپیس" },
  hooks: {
    beforeValidate: [
      ({ data, value }) => {
        if (value && String(value).trim()) return value;
        const source = data?.title || data?.name;
        return typeof source === "string" && source.trim()
          ? formatSlug(source)
          : value;
      },
    ],
  },
};