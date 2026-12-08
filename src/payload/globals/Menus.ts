import type { GlobalConfig } from "payload";
import { anyone, isAdmin } from "../access";

export const Menus: GlobalConfig = {
  slug: "menus",
  access: {
    read: anyone,
    update: isAdmin,
  },
  admin: {
    group: "پیکربندی",
    description: "منوهای ناوبری سایت",
  },
  label: "منوها",
  fields: [
    {
      name: "primary",
      type: "array",
      label: "منوی اصلی",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
      ],
    },
    {
      name: "services",
      type: "array",
      label: "منوی خدمات",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "slug", type: "text" },
        { name: "href", type: "text" },
      ],
    },
    {
      name: "footer",
      type: "array",
      label: "لینک‌های فوتر",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
      ],
    },
  ],
};