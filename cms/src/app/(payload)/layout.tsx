import "./globals.css";

import type { ReactNode } from "react";
import config from "@payload-config";
import { RootLayout } from "@payloadcms/next/layouts";

export default async function Layout({ children }: { children: ReactNode }) {
  return <RootLayout config={config}>{children}</RootLayout>;
}