"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search as SearchIcon, FileText, MapPin, Wrench } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import type { SearchIndexEntry, SearchResult } from "@/lib/cms/search-index";

export function SearchSection({ entries }: { entries: SearchIndexEntry[] }) {
  const [query, setQuery] = useState("");

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    const norm = q.toLocaleLowerCase("fa");

    return entries
      .filter((e) => e.searchable.toLocaleLowerCase("fa").includes(norm))
      .slice(0, 30)
      .map(({ kind, title, href, desc }) => ({ kind, title, href, desc }));
  }, [entries, query]);

  const iconFor = (kind: SearchResult["kind"]) => {
    if (kind === "article") return <FileText className="size-5 text-accent" aria-hidden />;
    if (kind === "city") return <MapPin className="size-5 text-accent" aria-hidden />;
    return <Wrench className="size-5 text-accent" aria-hidden />;
  };

  return (
    <Section className="pt-6">
      <SectionHeading
        eyebrow="جستجو"
        title="به دنبال چه خدمتی هستید؟"
        subtitle="نام خدمت یا شهر موردنظر را جستجو کنید."
      />
      <div className="mx-auto max-w-2xl">
        <div className="relative">
          <SearchIcon
            className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="مثلاً: لوله بازکنی لاهیجان یا تخلیه چاه"
            className="w-full rounded-full border border-border bg-card py-4 pe-12 ps-5 text-base shadow-soft outline-none transition focus:border-accent"
            aria-label="جستجو در سایت"
            autoComplete="off"
          />
        </div>

        {query.trim().length >= 2 && results.length === 0 && (
          <p className="mt-8 rounded-2xl border border-border bg-card p-6 text-center text-base text-muted-foreground">
            نتیجه‌ای برای «{query}» پیدا نشد.
          </p>
        )}

        {results.length > 0 && (
          <ul className="mt-6 space-y-2">
            {results.map((r, i) => (
              <li key={`${r.kind}-${i}`}>
                <Link
                  href={r.href}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-accent"
                >
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-accent/10">
                    {iconFor(r.kind)}
                  </span>
                  <span>
                    <span className="block text-base font-bold">{r.title}</span>
                    <span className="mt-0.5 line-clamp-2 block text-base text-muted-foreground">
                      {r.desc}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}