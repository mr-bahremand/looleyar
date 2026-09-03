import type { City, LocalService, Service } from "./types";
import { cities } from "./cities";
import { services } from "./services";

export const site = {
  name: "لوله بازکنی گیلان",
  phone: "09104772284",
  phoneDisplay: "۰۹۱۰ ۴۷۷ ۲۲۸۴",
  phoneTel: "+989104772284",
  url: "https://loolebazkonigilan.ir",
  hours: "شبانه‌روزی",
  founded: 2005,
  experience: 20,
};

function cityLabel(slug: string): string {
  const c = cities.find((city) => city.slug === slug);
  return c ? c.name : slug;
}

function nearbyCitiesLabel(city: City): string {
  return city.nearbySlugs.map(cityLabel).join("، ");
}

function localIntro(city: City, service: Service): string {
  if (service.slug === "sewer-emptying") {
    return `پر شدن چاه فاضلاب ${city.name} یکی از رایج‌ترین درخواست‌های ساکنان ${city.name} و حومه است. بافت متراکم شهر و رطوبت بالای استان گیلان باعث می‌شود چاه‌ها زودتر از حد معمول پر شوند و به تخلیه اصولی و به‌موقع نیاز داشته باشند.`;
  }
  return `مشکل ${service.name} در ${city.name} با توجه به بافت ساختمان‌ها و رطوبت بالای استان گیلان بسیار رایج است. تیم ${site.name} با دستگاه‌های پیشرفته و نیروی آشنا به منطقه، در کمترین زمان به محل شما اعزام می‌شود.`;
}

function benefitBody(city: City, service: Service, index: number): string {
  if (index === 0) {
    return `ما در ${city.name} و شهرهای ${nearbyCitiesLabel(city)}، با تجربه و تجهیزات به‌روز کار را اصولی و تضمینی انجام می‌دهیم.`;
  }
  return `با رعایت نکات فنی و بهداشتی، ${service.shortName} به‌صورت تمیز و بدون آسیب به ساختمان انجام می‌شود.`;
}

function benefitsFor(city: City, service: Service): { title: string; body: string }[] {
  return service.benefits.map((b, i) => ({
    title: b,
    body: benefitBody(city, service, i),
  }));
}

function faqsFor(city: City, service: Service) {
  const cityName = city.name;
  return [
    ...service.faqs,
    {
      question: `هزینه ${service.shortName} در ${cityName} چقدر است؟`,
      answer: `قیمت ${service.shortName} در ${cityName} به نوع و شدت مشکل، مدت زمان کار و تجهیزات موردنیاز بستگی دارد. با تماس با ۰۹۱۰۴۷۷۲۲۸۴ قیمت شفاف قبل از شروع کار اعلام می‌شود و هیچ هزینه پنهانی وجود ندارد.`,
    },
    {
      question: `آیا ${service.shortName} در تمام مناطق ${cityName} انجام می‌شود؟`,
      answer: `بله، ما به تمام مناطق ${cityName} و محله‌های ${city.neighborhoods.slice(0, 3).join("، ")} و حومه اعزام می‌شویم. کافی است محل خود را اعلام کنید تا نزدیک‌ترین تیم به شما اعزام شود.`,
    },
    {
      question: `مدت زمان اعزام برای ${service.shortName} در ${cityName} چقدر است؟`,
      answer: `در بیشتر مواقع نیروی کارا در کمتر از ۳۰ دقیقه به محل شما در ${cityName} می‌رسد و در موارد اضطراری شبانه، اولویت با اعزام سریع است.`,
    },
  ];
}

export function composeLocalService(city: City, service: Service): LocalService {
  const title = `${service.name} در ${city.name}`;
  return {
    city,
    service,
    path: `/${city.slug}/${service.slug}`,
    h1: `${service.name} ${city.name}`,
    metaTitle: `${title} | قیمت و اعزام سریع`,
    metaDescription: `${service.name} ${city.name} به‌صورت شبانه‌روزی و تضمینی با اعزام سریع به تمام محله‌ها. ${service.seo.description} برای اعزام فوری با ۰۹۱۰۴۷۷۲۲۸۴ تماس بگیرید.`,
    keywords: [`${service.name} ${city.name}`, `${service.name} شبانه‌روزی ${city.name}`, ...service.seo.keywords],
    intro: localIntro(city, service),
    introParagraphs: [service.description],
    benefits: benefitsFor(city, service),
    faqs: faqsFor(city, service),
    responseTime: "زیر ۳۰ دقیقه",
    guarantee: `کار ${service.name} در ${city.name} با ضمانت کیفیت انجام می‌شود؛ اگر مشکل به‌درستی رفع نشود، دوباره بدون هزینه پیگیری می‌شود.`,
  };
}

export function allLocalServices(): LocalService[] {
  return cities.flatMap((city) =>
    services.map((service) => composeLocalService(city, service))
  );
}

export function localServicePaths(): { city: string; service: string }[] {
  return allLocalServices().map((s) => ({ city: s.city.slug, service: s.service.slug }));
}

export { cities, services };
