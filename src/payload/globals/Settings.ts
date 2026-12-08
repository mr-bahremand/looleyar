import type { GlobalConfig } from "payload";
import { anyone, isAdmin } from "../access";

export const Settings: GlobalConfig = {
  slug: "settings",
  access: {
    read: anyone,
    update: isAdmin,
  },
  admin: {
    group: "پیکربندی",
    description: "تنظیمات کلی سایت و اطلاعات تماس",
  },
  label: "تنظیمات سایت",
  fields: [
    {
      name: "siteName",
      type: "text",
      defaultValue: "لوله بازکنی گیلان",
      label: "نام سایت",
    },
    {
      name: "tagline",
      type: "text",
      label: "شعار",
    },
    {
      name: "description",
      type: "textarea",
      label: "توضیحات سایت (meta)",
    },
    {
      name: "url",
      type: "text",
      label: "آدرس سایت",
    },
    {
      type: "group",
      name: "contact",
      label: "اطلاعات تماس",
      fields: [
        { name: "phone", type: "text", label: "شماره تلفن" },
        { name: "phoneDisplay", type: "text", label: "نمایش تلفن" },
        { name: "phoneTel", type: "text", label: "تلفن (tel:)" },
        { name: "whatsapp", type: "text", label: "واتس‌اپ" },
        { name: "telegram", type: "text", label: "تلگرام" },
        { name: "email", type: "email", label: "ایمیل" },
      ],
    },
    {
      type: "group",
      name: "business",
      label: "اطلاعات کسب‌وکار",
      fields: [
        { name: "address", type: "text", label: "آدرس" },
        { name: "hours", type: "text", label: "ساعات کاری" },
        { name: "founded", type: "number", label: "سال تأسیس" },
        { name: "experienceYears", type: "number", label: "سال تجربه" },
        { name: "rating", type: "number", label: "امتیاز" },
        { name: "reviewCount", type: "number", label: "تعداد نظرات" },
        {
          type: "group",
          name: "geo",
          label: "مختصات جغرافیایی",
          fields: [
            { name: "lat", type: "number" },
            { name: "lng", type: "number" },
          ],
        },
      ],
    },
    {
      name: "keywords",
      type: "array",
      label: "کلمات کلیدی",
      fields: [{ name: "keyword", type: "text" }],
    },
    {
      type: "group",
      name: "socials",
      label: "شبکه‌های اجتماعی",
      fields: [
        { name: "instagram", type: "text" },
        { name: "telegram", type: "text" },
      ],
    },
    {
      name: "logo",
      type: "upload",
      relationTo: "media",
      label: "لوگو",
    },
  ],
};