import type { Metadata } from "next";
import config from "@payload-config";
import { NotFoundPage, generatePageMetadata } from "@payloadcms/next/views";
import type { SearchParams } from "next/dist/server/request/search-params";

type Args = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<SearchParams>;
};

export const generateMetadata = async ({
  params,
  searchParams,
}: Args): Promise<Metadata> =>
  generatePageMetadata({ config, params, searchParams });

export default async function NotFound({ params }: Args) {
  return NotFoundPage({ config, params });
}