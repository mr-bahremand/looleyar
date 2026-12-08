import { Container } from "@/components/section";
import { CallButton } from "@/components/ui/call-button";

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
              <CallButton variant="inverse" size="lg" className="w-full sm:w-auto" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}