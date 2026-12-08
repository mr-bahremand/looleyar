import path from "path";
import { fileURLToPath } from "url";

import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";
import { en } from "@payloadcms/translations/languages/en";
import { fa } from "@payloadcms/translations/languages/fa";

import { Users } from "./payload/collections/Users";
import { Services } from "./payload/collections/Services";
import { Cities } from "./payload/collections/Cities";
import { Categories } from "./payload/collections/Categories";
import { Authors } from "./payload/collections/Authors";
import { Media } from "./payload/collections/Media";
import { Articles } from "./payload/collections/Articles";
import { FAQs } from "./payload/collections/FAQs";
import { Reviews } from "./payload/collections/Reviews";
import { ContactSubmissions } from "./payload/collections/ContactSubmissions";

import { Settings } from "./payload/globals/Settings";
import { Menus } from "./payload/globals/Menus";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const serverURL = process.env.CMS_URL || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const DEV_SECRET = "looleyar-local-dev-secret-change-me";

/**
 * The secret must be provided by the environment in production (including the
 * production build). The predictable fallback exists only for local
 * development so a misconfigured deployment fails loudly instead of shipping
 * a guessable secret.
 */
const secret =
  process.env.PAYLOAD_SECRET ??
  (process.env.NODE_ENV === "production" ? undefined : DEV_SECRET);

if (!secret) {
  throw new Error(
    "PAYLOAD_SECRET is required. Generate one with: openssl rand -base64 32",
  );
}

export default buildConfig({
  serverURL,
  admin: {
    user: "users",
    importMap: {
      baseDir: path.resolve(dirname, "payload"),
    },
    meta: {
      titleSuffix: " | لوله بازکنی گیلان",
      icons: [{ url: "/favicon.svg" }],
    },
    components: {
      beforeLogin: ["./custom/admin-font#AdminFont"],
    },
  },
  i18n: {
    fallbackLanguage: "fa",
    supportedLanguages: { en, fa },
  },
  cors: [serverURL],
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
  secret,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI || "file:./db/looleyar.payload.db",
    },
  }),
  sharp,
});
