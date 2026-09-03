const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

const faNumberFormatter = new Intl.NumberFormat("fa-IR");

export function formatNumber(value: number): string {
  return faNumberFormatter.format(value);
}

const toEn = (s: string) =>
  s
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

export function faToEn(input: string | number): string {
  return toEn(String(input)).replace(/[،,]/g, ".");
}