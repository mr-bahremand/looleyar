import type { Metadata } from "next";
import { Phone, MessageCircle, Send, Mail, MapPin, Clock } from "lucide-react";
import { site } from "@/lib/site";
import { buildMetadata, localBusinessJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Section, SectionHeading } from "@/components/section";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = buildMetadata({
  title: "تماس با لوله بازکنی گیلان",
  description:
    "تماس با لوله بازکنی گیلان برای اعزام فوری لوله بازکنی، تخلیه چاه و رفع گرفتگی فاضلاب در شهرهای گیلان. شماره ۰۹۱۰۴۷۷۲۲۸۴، شبانه‌روزی.",
  path: "/contact",
});

const channels = [
  {
    icon: Phone,
    label: "تماس تلفنی",
    value: site.phoneDisplay,
    href: `tel:${site.phoneTel}`,
    dir: "ltr" as const,
  },
  {
    icon: MessageCircle,
    label: "واتس‌اپ",
    value: "گفتگو در واتس‌اپ",
    href: site.whatsapp,
    external: true,
  },
  {
    icon: Send,
    label: "تلگرام",
    value: site.socials.telegram ? "@loolebazkonigilan" : site.phoneDisplay,
    href: site.telegram,
    external: true,
  },
  {
    icon: Mail,
    label: "ایمیل",
    value: site.email,
    href: `mailto:${site.email}`,
    dir: "ltr" as const,
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: "تماس با ما", path: "/contact" }])} />
      <Breadcrumbs items={[{ name: "تماس با ما" }]} />
      <Section className="pt-6">
        <SectionHeading
          eyebrow="تماس با ما"
          title="برای اعزام سریع، همین حالا تماس بگیرید"
          subtitle="پاسخگویی شبانه‌روزی؛ نیازمندی خود را اعلام کنید تا نزدیک‌ترین تیم اعزام شود."
        />

        <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
          <div className="flex h-fit flex-col gap-4">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <h2 className="mb-5 text-lg font-bold">راه‌های ارتباطی</h2>
              <ul className="space-y-4">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      {...(c.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-center gap-3"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-white">
                        <c.icon className="size-5" aria-hidden />
                      </span>
                      <span>
                        <span className="block text-sm font-bold">{c.label}</span>
                        <span
                          dir={c.dir}
                          className="block text-sm text-muted-foreground"
                        >
                          {c.value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
                <MapPin className="size-5 text-accent" aria-hidden /> محدوده خدمات
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {site.address}
              </p>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="size-4 text-accent" aria-hidden />
                ساعات پاسخگویی: {site.hours}
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </Section>
    </>
  );
}