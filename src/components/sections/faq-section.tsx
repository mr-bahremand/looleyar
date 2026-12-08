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
      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((f, i) => (
          <details
            key={i}
            className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
          >
            <summary className="flex w-full cursor-pointer select-none list-none items-center justify-between gap-4 px-5 py-4 text-start text-base font-bold [&::-webkit-details-marker]:hidden">
              <span>{f.question}</span>
              <Plus
                className="size-4 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
                aria-hidden
              />
            </summary>
            <div className="px-5 pb-5 text-base leading-relaxed text-muted-foreground">
              {f.answer}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}