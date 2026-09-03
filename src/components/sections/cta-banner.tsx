import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { toPersianDigits } from "@/lib/number";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/section";

export function CTABanner({
  title = "گرفتگی دارید؟ همین حالا با ما تماس بگیرید.",
  subtitle = "اعزام فوری شبانه‌روزی به تمام مناطق با ضمانت کیفیت و قیمت منصفانه.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-bl from-accent to-[#0e6e5c] p-8 text-accent-foreground sm:p-12">
          <div aria-hidden className="pointer-events-none absolute -top-16 -right-16 size-64 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-black sm:text-3xl">{title}</h2>
              <p className="mt-2 text-accent-foreground/85">{subtitle}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
              >
                <a href={`tel:${site.phoneTel}`}>
                  <Phone aria-hidden />
                  <span className="inline-flex flex-col items-start leading-none">
                    <span className="text-[10px] font-medium opacity-70">تماس فوری</span>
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
                className="border-white/40 bg-black/5 text-white backdrop-blur hover:bg-white/10"
              >
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden /> گفتگو در واتس‌اپ
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}