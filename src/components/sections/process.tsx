import { Check, PhoneCall, Search, Wrench } from "lucide-react";
import { site } from "@/lib/site";
import { toPersianDigits } from "@/lib/number";
import { Section, SectionHeading } from "@/components/section";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { Button } from "@/components/ui/button";

const steps = [
  {
    icon: PhoneCall,
    title: "تماس یا ثبت درخواست",
    body: "با شماره ما تماس بگیرید و مشکل را توضیح دهید؛ مشاوره اولیه رایگان است.",
  },
  {
    icon: Search,
    title: "اعزام و تشخیص",
    body: "نزدیک‌ترین تیم را اعزام و محل گرفتگی یا نشتی را دقیق بررسی می‌کنیم.",
  },
  {
    icon: Wrench,
    title: "رفع مشکل",
    body: "با دستگاه‌های پیشرفته و روش تمیز، بدون تخریب، مشکل را رفع می‌کنیم.",
  },
  {
    icon: Check,
    title: "تضمین و تحویل",
    body: "کار را تست و تحویل می‌دهیم و کیفیت را تضمین می‌کنیم.",
  },
];

export function ProcessSection() {
  return (
    <Section>
      <SectionHeading
        eyebrow="فرآیند کاری"
        title="در ۴ گام ساده به مشکل پایان دهید"
      />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <MotionReveal key={i} delay={i * 0.06}>
            <li className="relative h-full rounded-3xl border border-border bg-card p-6 shadow-soft">
              <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-accent/10 text-accent">
                <s.icon className="size-6" aria-hidden />
              </span>
              <span className="absolute end-4 top-4 text-4xl font-black text-muted/50" aria-hidden>
                {toPersianDigits(i + 1)}
              </span>
              <h3 className="mb-2 font-bold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </li>
          </MotionReveal>
        ))}
      </ol>
      <div className="mt-10 flex justify-center">
        <Button
          asChild
          size="lg"
          className="bg-cta text-cta-foreground hover:bg-cta/90"
        >
          <a href={`tel:${site.phoneTel}`}>
            <PhoneCall aria-hidden /> شروع با یک تماس — {toPersianDigits(site.phone)}
          </a>
        </Button>
      </div>
    </Section>
  );
}