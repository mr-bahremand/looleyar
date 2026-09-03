"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search as SearchIcon, FileText, MapPin, Wrench } from "lucide-react";
import { services } from "@/content/services";
import { cities } from "@/content/cities";
import { allLocalServices } from "@/content/composer";
import { articles } from "@/content/articles";
import { Section, SectionHeading } from "@/components/section";

type Result =
  | { kind: "service"; title: string; href: string; desc: string }
  | { kind: "city"; title: string; href: string; desc: string }
  | { kind: "local"; title: string; href: string; desc: string }
  | { kind: "article"; title: string; href: string; desc: string };

export function SearchSection() {
  const [query, setQuery] = useState("");

  const results = useMemo<Result[]>(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    const norm = q.toLocaleLowerCase("fa");

    const matches = (text: string) => text.toLocaleLowerCase("fa").includes(norm);

    const serviceResults: Result[] = services
      .filter((s) => matches(`${s.name} ${s.shortName}`))
      .map((s) => ({
        kind: "service",
        title: s.name,
        href: `/services/${s.slug}/`,
        desc: s.description,
      }));

    const cityResults: Result[] = cities
      .filter((c) => matches(`لوله بازکنی ${c.name}`))
      .map((c) => ({
        kind: "city",
        title: `لوله بازکنی ${c.name}`,
        href: `/${c.slug}/`,
        desc: c.description,
      }));

    const localResults: Result[] = allLocalServices()
      .filter((ls) => matches(`${ls.service.name} ${ls.city.name}`))
      .slice(0, 20)
      .map((ls) => ({
        kind: "local",
        title: `${ls.service.name} ${ls.city.name}`,
        href: `${ls.path}/`,
        desc: ls.metaDescription,
      }));

    const articleResults: Result[] = articles
      .filter((a) => matches(`${a.title} ${a.excerpt}`))
      .map((a) => ({
        kind: "article",
        title: a.title,
        href: `/blog/${a.slug}/`,
        desc: a.excerpt,
      }));

    return [...serviceResults, ...cityResults, ...localResults, ...articleResults].slice(
      0,
      30
    );
  }, [query]);

  const iconFor = (kind: Result["kind"]) => {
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
            placeholder="مثلاً: لوله بازکنی رشت یا تخلیه چاه"
            className="w-full rounded-full border border-border bg-card py-4 pe-12 ps-5 text-sm shadow-soft outline-none transition focus:border-accent"
            aria-label="جستجو در سایت"
          />
        </div>

        {query.trim().length >= 2 && results.length === 0 && (
          <p className="mt-8 rounded-2xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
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
                    <span className="block text-sm font-bold">{r.title}</span>
                    <span className="mt-0.5 line-clamp-2 block text-sm text-muted-foreground">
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