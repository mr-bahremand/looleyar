import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
  },
  labels: {
    plural: "کاربران",
    singular: "کاربر",
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: "نام",
    },
  ],
};