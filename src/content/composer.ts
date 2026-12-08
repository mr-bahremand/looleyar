import type { City, LocalService, Service } from "./types";
import { cities } from "./cities";
import { services } from "./services";

export const site = {
  name: "لوله یار",
  phone: "۰۹۱۰ ۴۷۷ ۲۲۸۴",
  phoneDisplay: "۰۹۱۰ ۴۷۷ ۲۲۸۴",
  phoneTel: "+989104772284",
  url: "https://looleyar.ir",
  hours: "شبانه‌روزی",
  founded: 2005,
  experience: 20,
};

function cityLabel(slug: string): string {
  const c = cities.find((city) => city.slug === slug);
  return c ? c.name : slug;
}

function nearbyCitiesLabel(city: City, cityLabel: CityLabel): string {
  return city.nearbySlugs.map(cityLabel).join("، ");
}

type CityLabel = (slug: string) => string;

function localIntro(city: City, service: Service): string {
  if (service.slug === "sewer-emptying") {
    return `پر شدن چاه فاضلاب ${city.name} یکی از رایج‌ترین درخواست‌های ساکنان ${city.name} و حومه است. بافت متراکم شهر و رطوبت بالای استان گیلان باعث می‌شود چاه‌ها زودتر از حد معمول پر شوند و به تخلیه اصولی و به‌موقع نیاز داشته باشند.`;
  }
  return `مشکل ${service.name} در ${city.name} با توجه به بافت ساختمان‌ها و رطوبت بالای استان گیلان بسیار رایج است. تیم ${site.name} با دستگاه‌های پیشرفته و نیروی آشنا به منطقه، در کمترین زمان به محل شما اعزام می‌شود.`;
}

function benefitBody(city: City, service: Service, index: number, cityLabel: CityLabel): string {
  if (index === 0) {
    return `ما در ${city.name} و شهرهای ${nearbyCitiesLabel(city, cityLabel)}، با تجربه و تجهیزات به‌روز کار را اصولی و تضمینی انجام می‌دهیم.`;
  }
  return `با رعایت نکات فنی و بهداشتی، ${service.shortName} به‌صورت تمیز و بدون آسیب به ساختمان انجام می‌شود.`;
}

function benefitsFor(
  city: City,
  service: Service,
  cityLabel: CityLabel,
): { title: string; body: string }[] {
  return service.benefits.map((b, i) => ({
    title: b,
    body: benefitBody(city, service, i, cityLabel),
  }));
}

function faqsFor(city: City, service: Service) {
  const cityName = city.name;
  return [
    ...service.faqs,
{
        question: `هزینه ${service.shortName} در ${cityName} چقدر است؟`,
        answer: `قیمت ${service.shortName} در ${cityName} به نوع و شدت مشکل، مدت زمان کار و تجهیزات موردنیاز بستگی دارد. با تماس با ۰۹۱۰ ۴۷۷ ۲۲۸۴ قیمت شفاف قبل از شروع کار اعلام می‌شود و هیچ هزینه پنهانی وجود ندارد.`,
      },
    {
      question: `آیا ${service.shortName} در تمام مناطق ${cityName} انجام می‌شود؟`,
      answer: `بله، ما به تمام مناطق ${cityName} و خیابان‌های اصلی مانند ${city.streets.slice(0, 3).join("، ")} و حومه اعزام می‌شویم. کافی است محل خود را اعلام کنید تا نزدیک‌ترین تیم به شما اعزام شود.`,
    },
    {
      question: `مدت زمان اعزام برای ${service.shortName} در ${cityName} چقدر است؟`,
      answer: `در بیشتر مواقع نیروی کارا در کمتر از ۳۰ دقیقه به محل شما در ${cityName} می‌رسد و در موارد اضطراری شبانه، اولویت با اعزام سریع است.`,
    },
  ];
}

export function composeLocalService(
  city: City,
  service: Service,
  lookup: CityLabel = cityLabel,
): LocalService {
  const cityName = city.name;
  const nearbyNames = city.nearbySlugs
    .map(lookup)
    .filter((n) => /[\u0600-\u06FF]/.test(n))
    .slice(0, 2)
    .join(" و ");

  const metaTitle = `${service.name} در ${cityName}`;
  const benefit = service.benefits[0] ?? service.description;
  const reach = nearbyNames
    ? `با اعزام ۲۴ ساعته به ${cityName}، ${nearbyNames}.`
    : `با اعزام ۲۴ ساعته به ${cityName} و حومه.`;
  const metaDescription = `${service.name} در ${cityName}؛ ${benefit}. ${reach}`;

  return {
    city,
    service,
    path: `/${city.slug}/${service.slug}`,
    h1: `${service.name} ${cityName}`,
    metaTitle,
    metaDescription,
    keywords: [`${service.name} ${cityName}`, `${service.name} شبانه‌روزی ${cityName}`, ...service.seo.keywords],
    intro: localIntro(city, service),
    introParagraphs: [service.description],
    benefits: benefitsFor(city, service, lookup),
    faqs: faqsFor(city, service),
    responseTime: "زیر ۳۰ دقیقه",
    guarantee: `کار ${service.name} در ${cityName} با ضمانت کیفیت انجام می‌شود؛ اگر مشکل به‌درستی رفع نشود، دوباره بدون هزینه پیگیری می‌شود.`,
  };
}

/**
 * Builds the 154 city x service landings from whatever data the caller supplies,
 * so the CMS and the committed fallback produce identical output.
 */
export function composeAllLocal(
  cityList: City[],
  serviceList: Service[],
): LocalService[] {
  const names = new Map(cityList.map((c) => [c.slug, c.name]));
  const lookup: CityLabel = (slug) => names.get(slug) ?? slug;
  return cityList.flatMap((city) =>
    serviceList.map((service) => composeLocalService(city, service, lookup))
  );
}

export function allLocalServices(): LocalService[] {
  return composeAllLocal(cities, services);
}

export function localServicePaths(): { city: string; service: string }[] {
  return allLocalServices().map((s) => ({ city: s.city.slug, service: s.service.slug }));
}

export { cities, services };
