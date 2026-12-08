import type { CollectionConfig } from "payload";
import { anyone, isAdmin } from "../access";

export const FAQs: CollectionConfig = {
  slug: "faqs",
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    admin: isAdmin,
  },
  admin: {
    useAsTitle: "question",
    defaultColumns: ["question", "categoryLabel"],
    group: "محتوا",
  },
  labels: {
    plural: "سوالات متداول",
    singular: "سوال متداول",
  },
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
    {
      name: "categoryLabel",
      type: "text",
      label: "دسته (اختیاری)",
    },
    {
      name: "order",
      type: "number",
      label: "ترتیب",
    },
  ],
};