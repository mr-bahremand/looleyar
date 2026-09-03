"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "لطفاً نام خود را وارد کنید."),
  phone: z
    .string()
    .min(10, "شماره تماس معتبر وارد کنید.")
    .regex(/^[0-9۰-۹]+$/, "شماره تماس معتبر وارد کنید."),
  service: z.string().optional(),
  message: z.string().min(5, "توضیح کوتاهی از مشکل وارد کنید."),
});

type FormData = z.infer<typeof schema>;

const services = [
  "لوله بازکنی",
  "تخلیه چاه",
  "بازکردن توالت",
  "رفع بوی بد فاضلاب",
  "درآوردن شیء از لوله",
  "سایر",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  function onSubmit(data: FormData) {
    console.log("contact", data);
    reset();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  }

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
      {submitted ? (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <CheckCircle2 className="size-12 text-emerald-500" aria-hidden />
          <h3 className="text-lg font-bold">درخواست شما ثبت شد</h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            کارشناسان ما به‌زودی با شما تماس می‌گیرند. اگر درخواست فوری است،
            مستقیم تماس بگیرید.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-bold">
              نام شما
            </label>
            <input
              id="name"
              type="text"
              placeholder="مثلاً علی رضایی"
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-accent"
              {...register("name")}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-bold">
              شماره تماس
            </label>
            <input
              id="phone"
              type="tel"
              dir="ltr"
              placeholder="09123456789"
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-right text-sm outline-none transition focus:border-accent"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-bold">
              نوع مشکل
            </label>
          <select
            id="service"
            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-accent"
            {...register("service")}
          >
            <option value="">انتخاب خدمت (اختیاری)</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-sm font-bold">
              توضیح مشکل
            </label>
          <textarea
            id="message"
            rows={4}
            placeholder="مشکل خود را کوتاه شرح دهید..."
            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-accent"
            {...register("message")}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-cta text-sm font-bold text-white shadow-soft transition hover:bg-cta/90 disabled:opacity-60"
        >
          <Send aria-hidden /> ارسال درخواست
        </button>
      </form>
    )}
  </div>
);
}