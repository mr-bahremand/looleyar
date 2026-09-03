import Link from "next/link";
import { BadgeCheck, Clock, Phone, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import { toPersianDigits } from "@/lib/number";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/section";

const trustItems = [
  { icon: Clock, label: "اعزام فوری ۲۴ ساعته" },
  { icon: ShieldCheck, label: "کار تضمینی" },
  { icon: BadgeCheck, label: "بیش از ۲۰ سال تجربه" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-bl from-primary via-primary to-[#0a2a5e]">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-24 size-96 rounded-full bg-cta/10 blur-3xl"
      />

      <Container className="relative py-16 text-primary-foreground sm:py-24">
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold backdrop-blur">
            <span className="size-2 animate-pulse rounded-full bg-emerald-400" aria-hidden />
            پاسخگویی شبانه‌روزی در استان گیلان
          </p>
          <h1 className="text-4xl font-black leading-tight sm:text-5xl">
            لوله بازکنی، تخلیه چاه و رفع گرفتگی فاضلاب
            <span className="mt-2 block text-accent">در شهرهای گیلان</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
            {site.name} با بیش از ۲۰ سال تجربه، دستگاه‌های پیشرفته و نیروی متخصص،
            مشکل گرفتگی لوله و فاضلاب شما را در رشت، لاهیجان، لنگرود، بندر انزلی
            و سراسر گیلان در کمترین زمان رفع می‌کند.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="bg-cta text-cta-foreground hover:bg-cta/90"
            >
              <a href={`tel:${site.phoneTel}`}>
                <Phone aria-hidden />
                <span className="inline-flex flex-col items-start leading-none">
                  <span className="text-[10px] font-medium opacity-80">
                    تماس فوری — بدون هزینه اضافه
                  </span>
                  <span dir="ltr" className="text-base font-black">
                    {toPersianDigits(site.phone)}
                  </span>
                </span>
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/10 text-primary-foreground backdrop-blur hover:bg-white/20"
            >
              <Link href="/services/">مشاهده خدمات</Link>
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {trustItems.map((t) => (
              <div
                key={t.label}
                className="flex items-center gap-2.5 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur"
              >
                <t.icon className="size-5 text-accent" aria-hidden />
                <dt className="text-sm font-semibold">{t.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}