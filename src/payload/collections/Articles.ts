import type { CollectionConfig } from "payload";
import { anyone, isAdmin } from "../access";
import { seoField, slugField } from "../fields/seo";

export const Articles: CollectionConfig = {
  slug: "articles",
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    admin: isAdmin,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "date"],
    group: "محتوا",
  },
  labels: {
    plural: "مقالات",
    singular: "مقاله",
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "عنوان مقاله",
    },
    slugField,
    {
      name: "excerpt",
      type: "textarea",
      label: "خلاصه",
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "categories",
      label: "دسته",
    },
    {
      name: "author",
      type: "relationship",
      relationTo: "authors",
      label: "نویسنده",
    },
    {
      name: "cover",
      type: "upload",
      relationTo: "media",
      label: "تصویر شاخص",
    },
    {
      name: "body",
      type: "richText",
      required: true,
      label: "محتوا",
    },
    {
      name: "date",
      type: "date",
      admin: { date: { pickerAppearance: "dayOnly" } },
      label: "تاریخ انتشار",
    },
    {
      name: "tags",
      type: "array",
      label: "برچسب‌ها",
      fields: [{ name: "tag", type: "text" }],
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      label: "ویژه",
    },
    seoField,
  ],
};