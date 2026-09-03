import type { CollectionConfig } from "payload";
import { anyone, isAdmin } from "../access";
import { slugField } from "../fields/seo";

export const Categories: CollectionConfig = {
  slug: "categories",
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    admin: isAdmin,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug"],
    group: "Content",
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "عنوان دسته",
    },
    slugField,
    {
      name: "description",
      type: "textarea",
      label: "توضیح",
    },
  ],
};