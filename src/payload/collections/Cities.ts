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
    description: "شهرها و مناطق تحت پوشش",
  },
  labels: {
    plural: "شهرها",
    singular: "شهر",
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
      label: "عرض جغرافیایی",
      admin: { description: "عرض جغرافیایی (شمال N)" },
    },
    {
      name: "longitude",
      type: "number",
      label: "طول جغرافیایی",
      admin: { description: "طول جغرافیایی (شرق E)" },
    },
    {
      name: "neighborhoods",
      type: "array",
      label: "محله‌ها",
      fields: [{ name: "neighborhood", type: "text", label: "محله" }],
    },
    {
      name: "nearbySlugs",
      type: "array",
      label: "شهرهای مجاور (slug)",
      fields: [{ name: "slug", type: "text", label: "اسلاگ شهر" }],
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