import type { CollectionConfig } from "payload";
import { anyone, isAdmin } from "../access";

export const ContactSubmissions: CollectionConfig = {
  slug: "contact-submissions",
  access: {
    read: isAdmin,
    create: anyone,
    update: isAdmin,
    delete: isAdmin,
    admin: isAdmin,
  },
  admin: {
    useAsTitle: "name",
    group: "Forms",
    defaultColumns: ["name", "phone", "service", "status", "createdAt"],
    description: "درخواست‌های ثبت‌شده از فرم تماس سایت",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      label: "نام",
    },
    {
      name: "phone",
      type: "text",
      required: true,
      label: "شماره تماس",
    },
    {
      name: "service",
      type: "text",
      label: "خدمت درخواستی",
    },
    {
      name: "message",
      type: "textarea",
      required: true,
      label: "توضیح",
    },
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      admin: { position: "sidebar" },
      options: [
        { label: "جدید", value: "new" },
        { label: "در تماس", value: "contacted" },
        { label: "انجام شد", value: "done" },
      ],
    },
  ],
};