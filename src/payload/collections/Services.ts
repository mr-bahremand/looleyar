import type { CollectionConfig } from "payload";
import { anyone, isAdmin } from "../access";
import { faqField, seoField, slugField } from "../fields/seo";

export const iconOptions = [
  "showerhead",
  "tanker",
  "bath",
  "pipe",
  "wind",
  "search",
  "kitchen",
  "bathtub",
  "wrench",
  "pump",
  "alert",
  "timer",
] as const;

export const Services: CollectionConfig = {
  slug: "services",
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    admin: isAdmin,
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "slug", "shortName"],
    group: "محتوا",
  },
  labels: {
    plural: "خدمات",
    singular: "خدمت",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      label: "نام خدمت",
    },
    slugField,
    {
      name: "shortName",
      type: "text",
      label: "نام کوتاه",
    },
    {
      name: "icon",
      type: "select",
      required: true,
      label: "آیکون (نام مجازی)",
      admin: { description: "نام آیکون کتابخانه Lucide" },
      options: iconOptions.map((i) => ({ label: i, value: i })),
      defaultValue: "showerhead",
    },
    {
      name: "description",
      type: "textarea",
      required: true,
      label: "توضیح",
    },
    {
      name: "benefits",
      type: "array",
      label: "مزایا",
      fields: [{ name: "benefit", type: "text", required: true, label: "مزیت" }],
    },
    faqField,
    seoField,
  ],
};