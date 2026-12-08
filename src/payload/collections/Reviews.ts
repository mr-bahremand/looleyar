import type { CollectionConfig } from "payload";
import { isAdmin } from "../access";

export const Reviews: CollectionConfig = {
  slug: "reviews",
  access: {
    // Anonymous readers only ever see moderated reviews. Admins see everything.
    read: ({ req }) => (req.user ? true : { status: { equals: "published" } }),
    // Reviews are only created by the site owner from the admin panel.
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    admin: isAdmin,
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "rating", "city", "date"],
    group: "محتوا",
  },
  labels: {
    plural: "نظرات",
    singular: "نظر",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      maxLength: 80,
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
      maxLength: 1200,
      label: "متن نظر",
    },
    {
      name: "status",
      type: "select",
      // New reviews stay hidden until an admin publishes them.
      defaultValue: "pending",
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