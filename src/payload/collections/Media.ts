import path from "path";
import type { CollectionConfig } from "payload";
import { fileURLToPath } from "url";
import { anyone, isAdmin } from "../access";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    admin: isAdmin,
  },
  admin: {
    useAsTitle: "alt",
  },
  labels: {
    plural: "رسانه",
    singular: "رسانه",
  },
  upload: {
    staticDir: path.resolve(dirname, "../../../media"),
    mimeTypes: ["image/*"],
    imageSizes: [
      { name: "thumbnail", width: 400, height: 400, position: "centre" },
      { name: "card", width: 800, height: 600, position: "centre" },
      { name: "hero", width: 1600, height: 900, position: "centre" },
      { name: "og", width: 1200, height: 630, position: "centre" },
    ],
    focalPoint: true,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      label: "متن جایگزین (Alt)",
    },
    {
      name: "caption",
      type: "text",
      label: "توضیح (Caption)",
    },
  ],
};