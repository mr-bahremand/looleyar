import type { CollectionConfig } from "payload";
import { anyone, isAdmin } from "../access";

export const Reviews: CollectionConfig = {
  slug: "reviews",
  access: {
    read: anyone,
    create: anyone,
    update: isAdmin,
    delete: isAdmin,
    admin: isAdmin,
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "rating", "city", "date"],
    group: "Content",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      label: "نام مشتری",
    },
    {
      name: "title",
      type: "text",
      label: "عنوان",
    },
    {
      name: "city",
      type: "relationship",
      relationTo: "cities",
      label: "شهر",
    },
    {
      name: "service",
      type: "relationship",
      relationTo: "services",
      label: "خدمت",
    },
    {
      name: "rating",
      type: "number",
      required: true,
      min: 1,
      max: 5,
      defaultValue: 5,
      label: "امتیاز",
    },
    {
      name: "text",
      type: "textarea",
      required: true,
      label: "متن نظر",
    },
    {
      name: "status",
      type: "select",
      defaultValue: "published",
      options: [
        { label: "منتشرشده", value: "published" },
        { label: "در انتظار", value: "pending" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "date",
      type: "date",
      admin: { date: { pickerAppearance: "dayOnly" } },
      label: "تاریخ",
    },
  ],
};