import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";
import sharp from "sharp";

import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";

import { Users } from "./src/collections/Users";
import { Services } from "./src/collections/Services";
import { Cities } from "./src/collections/Cities";
import { Categories } from "./src/collections/Categories";
import { Authors } from "./src/collections/Authors";
import { Media } from "./src/collections/Media";
import { Articles } from "./src/collections/Articles";
import { FAQs } from "./src/collections/FAQs";
import { Reviews } from "./src/collections/Reviews";
import { ContactSubmissions } from "./src/collections/ContactSubmissions";

import { Settings } from "./src/globals/Settings";
import { Menus } from "./src/globals/Menus";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  serverURL: process.env.CMS_URL || "http://localhost:3001",
  admin: {
    user: "users",
    importMap: {
      baseDir: path.resolve(dirname, "src"),
    },
    meta: {
      titleSuffix: " | لوله بازکنی گیلان",
      icons: [{ url: "/favicon.svg" }],
    },
  },
  cors: [process.env.CMS_URL || "http://localhost:3001"],
  collections: [
    Users,
    Services,
    Cities,
    Categories,
    Authors,
    Media,
    Articles,
    FAQs,
    Reviews,
    ContactSubmissions,
  ],
  globals: [Settings, Menus],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "loolebar-dev-secret-change-me",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI || "file:./looleyar.payload.db",
    },
  }),
  sharp,
});