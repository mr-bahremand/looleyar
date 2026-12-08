import type { CollectionConfig } from "payload";
import { anyone, isAdmin } from "../access";
import { slugField } from "../fields/seo";

export const Authors: CollectionConfig = {
  slug: "authors",
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    admin: isAdmin,
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "title"],
    group: "محتوا",
  },
  labels: {
    plural: "نویسندگان",
    singular: "نویسنده",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      label: "نام نویسنده",
    },
    slugField,
    {
      name: "title",
      type: "text",
      label: "سمت",
    },
    {
      name: "email",
      type: "email",
      label: "ایمیل",
    },
    {
      name: "bio",
      type: "textarea",
      label: "بیوگرافی",
    },
    {
      name: "avatar",
      type: "upload",
      relationTo: "media",
      label: "تصویر نویسنده",
    },
  ],
};