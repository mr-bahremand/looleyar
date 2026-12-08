import type { CollectionConfig } from "payload";
import { isAdmin } from "../access";

export const ContactSubmissions: CollectionConfig = {
  slug: "contact-submissions",
  access: {
    read: isAdmin,
    // Public submissions go through `POST /api/contact/`, which validates and
    // rate-limits before writing with `overrideAccess`. Direct REST creates
    // stay admin-only so the anti-spam layer cannot be bypassed.
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    admin: isAdmin,
  },
  admin: {
    useAsTitle: "name",
    group: "فرم‌ها",
    defaultColumns: ["name", "phone", "service", "status", "createdAt"],
    description: "درخواست‌های ثبت‌شده از فرم تماس سایت",
  },
  labels: {
    plural: "درخواست‌های تماس",
    singular: "درخواست تماس",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      maxLength: 80,
      label: "نام",
    },
    {
      name: "phone",
      type: "text",
      required: true,
      maxLength: 20,
      label: "شماره تماس",
    },
    {
      name: "service",
      type: "text",
      maxLength: 120,
      label: "خدمت درخواستی",
    },
    {
      name: "message",
      type: "textarea",
      required: true,
      maxLength: 1500,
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