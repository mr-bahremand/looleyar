"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { FAQ } from "@/content/types";
import { Section, SectionHeading } from "@/components/section";

export function FAQSection({
  faqs,
  title = "سوالات متداول",
  subtitle,
}: {
  faqs: FAQ[];
  title?: string;
  subtitle?: string;
}) {
  return (
    <Section>
      <SectionHeading eyebrow="پرسش و پاسخ" title={title} subtitle={subtitle} />
      <Accordion.Root
        type="single"
        collapsible
        className="mx-auto max-w-3xl space-y-3"
      >
        {faqs.map((f, i) => (
          <Accordion.Item
            key={i}
            value={`item-${i}`}
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-bold sm:text-base">
                <span>{f.question}</span>
                <Plus
                  className="size-4 shrink-0 text-accent transition-transform duration-300 group-data-[state=open]:rotate-45"
                  aria-hidden
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden">
              <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {f.answer}
              </div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </Section>
  );
}