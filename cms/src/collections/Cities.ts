import type { CollectionConfig } from "payload";
import { anyone, isAdmin } from "../access";
import { seoField, slugField } from "../fields/seo";

export const Cities: CollectionConfig = {
  slug: "cities",
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    admin: isAdmin,
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "slug", "populationLabel"],
    description: "Cities",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      label: "نام شهر",
    },
    slugField,
    {
      name: "province",
      type: "text",
      defaultValue: "گیلان",
      label: "استان",
    },
    {
      name: "latitude",
      type: "number",
      admin: { description: "عرض جغرافیایی (N)" },
    },
    {
      name: "longitude",
      type: "number",
      admin: { description: "طول جغرافیایی (E)" },
    },
    {
      name: "neighborhoods",
      type: "array",
      label: "محله‌ها",
      fields: [{ name: "neighborhood", type: "text" }],
    },
    {
      name: "nearbySlugs",
      type: "array",
      label: "شهرهای مجاور (slug)",
      fields: [{ name: "slug", type: "text" }],
    },
    {
      name: "populationLabel",
      type: "text",
      label: "برچسب جمعیت",
    },
    {
      name: "intro",
      type: "textarea",
      label: "مقدمه",
    },
    {
      name: "description",
      type: "textarea",
      label: "توضیح",
    },
    seoField,
  ],
};