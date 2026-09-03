import Link from "next/link";
import { SearchX, Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 text-center">
      <SearchX className="size-16 text-muted" aria-hidden />
      <h1 className="mt-6 text-4xl font-black sm:text-5xl">۴۰۴</h1>
      <p className="mt-3 max-w-md text-lg leading-relaxed text-muted-foreground">
        صفحه موردنظر پیدا نشد؛ شاید آدرس تغییر کرده یا محتوا جابه‌جا شده است.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-soft transition hover:bg-primary/90"
        >
          بازگشت به خانه
        </Link>
        <a
          href={`tel:${site.phoneTel}`}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-cta px-6 text-sm font-bold text-white shadow-soft transition hover:bg-cta/90"
        >
          <Phone aria-hidden /> تماس با ما
        </a>
      </div>
    </main>
  );
}