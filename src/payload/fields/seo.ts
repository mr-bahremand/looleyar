import type { Field } from "payload";

export const seoField: Field = {
  name: "seo",
  type: "group",
  label: "بهینه‌سازی موتور جستجو (SEO)",
  interfaceName: "SeoField",
  fields: [
    {
      name: "title",
      type: "text",
      label: "عنوان متا",
      admin: { description: "عنوان متای این صفحه" },
    },
    {
      name: "description",
      type: "textarea",
      label: "توضیح متا",
      admin: { description: "توضیح متا برای نتایج جستجو" },
    },
    {
      name: "keywords",
      type: "array",
      label: "کلمات کلیدی",
      fields: [{ name: "keyword", type: "text", label: "کلیدواژه" }],
    },
  ],
};

export const faqField: Field = {
  name: "faqs",
  type: "array",
  label: "سوالات متداول",
  minRows: 0,
  fields: [
    {
      name: "question",
      type: "text",
      required: true,
      label: "سوال",
    },
    {
      name: "answer",
      type: "textarea",
      required: true,
      label: "پاسخ",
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
  label: "اسلاگ (آدرس)",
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