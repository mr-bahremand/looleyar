"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "لطفاً نام خود را وارد کنید.").max(80, "نام بیش از حد طولانی است."),
  phone: z
    .string()
    .min(10, "شماره تماس معتبر وارد کنید.")
    .max(30, "شماره تماس معتبر وارد کنید.")
    .regex(/^[0-9۰-۹]+$/, "شماره تماس معتبر وارد کنید."),
  service: z.string().optional(),
  message: z
    .string()
    .min(5, "توضیح کوتاهی از مشکل وارد کنید.")
    .max(1500, "توضیح بیش از حد طولانی است."),
  website: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

// The public form posts to our validated, rate-limited route handler.
// (`trailingSlash: true` requires the trailing slash.)
const SUBMIT_ENDPOINT = "/api/contact/";

const services = [
  "لوله بازکنی",
  "تخلیه چاه",
  "بازکردن توالت",
  "رفع بوی بد فاضلاب",
  "درآوردن شیء از لوله",
  "سایر",
];

type SubmitState = "idle" | "success" | "error";

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    setSubmitState("idle");
    try {
      const response = await fetch(SUBMIT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          service: data.service || "",
          message: data.message,
          website: data.website || "",
        }),
      });
      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }
      reset();
      setSubmitState("success");
    } catch (error) {
      console.error("contact submission failed:", error);
      setSubmitState("error");
    }
  }

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
      {submitState === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col items-center gap-3 py-10 text-center"
        >
          <CheckCircle2 className="size-12 text-emerald-500" aria-hidden />
          <h3 className="text-lg font-bold">درخواست شما ثبت شد</h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            درخواست شما در سامانه ثبت شد و در اولین فرصت بررسی می‌شود. اگر کار
            فوری است، همین حالا تماس بگیرید.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
          <div className="hidden" aria-hidden>
            <label htmlFor="website">وب‌سایت</label>
            <input
              id="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-bold">
              نام شما
            </label>
            <input
              id="name"
              type="text"
              maxLength={80}
              placeholder="مثلاً علی رضایی"
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-base outline-none transition focus:border-accent"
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
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-right text-base outline-none transition focus:border-accent"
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
            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-base outline-none transition focus:border-accent"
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
            maxLength={1500}
            placeholder="مشکل خود را کوتاه شرح دهید..."
            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-base outline-none transition focus:border-accent"
            {...register("message")}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>
          )}
        </div>

        {submitState === "error" && (
          <p
            role="alert"
            className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            ارسال درخواست ناموفق بود. لطفاً دوباره تلاش کنید یا مستقیم تماس بگیرید.
          </p>
        )}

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