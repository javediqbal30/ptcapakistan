import {
  CITIES,
  HUBS,
  PROVINCES,
  cityBySlug,
  cityPath,
  townsServedBy,
  type City,
  type Province,
} from '@data/cities';
import { CITY_PAGES, type CityFaq, type CityPageContent } from '@data/cityPages';

/**
 * Builds the page model for every location landing page and enforces the
 * SEO rules at build time. A violation throws, so a bad page can never ship.
 */

export const TITLE_MAX = 55;
export const DESCRIPTION_MAX = 150;
const BRAND = 'PTCA';

export interface CityPageModel {
  city: City;
  province: Province;
  content: CityPageContent;
  path: string;
  /** Full <title>, brand included, <= 55 chars. */
  title: string;
  description: string;
  h1: string;
  breadcrumbTitle: string;
  ogTitle: string;
  faqs: CityFaq[];
  nearby: City[];
  towns: City[];
}

/** Longest candidate that fits the limit; never truncates blindly. */
export function buildTitle(cityName: string): string {
  const candidates = [
    `Taxation Institute in ${cityName}: Tax Courses | ${BRAND}`,
    `Taxation Institute in ${cityName} | Tax Courses`,
    `Taxation Institute in ${cityName} | ${BRAND}`,
    `Tax Institute in ${cityName} | ${BRAND}`,
  ];
  const fit = candidates.find((t) => t.length <= TITLE_MAX);
  if (!fit) throw new Error(`[cityPages] No title fits ${TITLE_MAX} chars for ${cityName}`);
  return fit;
}

export const buildH1 = (cityName: string) => `Taxation Institute in ${cityName}: Practical Tax & Corporate Courses`;

/** Stable small hash so each city gets a consistent mix of general FAQs. */
const hash = (s: string) => [...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);

/** Short, city-specific answer (the full provincial note is already in the page body). */
function provinceFaq(city: City, province: Province): CityFaq {
  if (province.id === 'gb' || province.id === 'ajk') {
    return {
      q: `Are PTCA's tax courses relevant if I live in ${city.name}?`,
      a: `Yes, with one caveat. ${province.name} has its own tax arrangements, so local applicability should be confirmed case by case, but the federal framework PTCA teaches is what applies whenever you work with businesses, employers or filings in the rest of Pakistan.`,
    };
  }
  if (province.id === 'islamabad') {
    return {
      q: `Which authority collects sales tax on services in ${city.name}?`,
      a: `The FBR. ${city.name} has no provincial revenue authority, so the FBR administers sales tax on services as well as income tax and sales tax on goods.`,
    };
  }
  return {
    q: `Which authority collects sales tax on services in ${city.name}?`,
    a: `The ${province.servicesTaxAuthority}. A business in ${city.name} therefore files services tax with the ${province.servicesTaxAuthority.replace(/ \(.*\)$/, '')} and income tax and sales tax on goods with the FBR.`,
  };
}

function generalFaqs(city: City): CityFaq[] {
  const pool: CityFaq[] = [
    {
      q: 'Do I need a commerce or law background to join?',
      a: 'Not for the Foundation in Tax & Corporate Course, which is introductory and open to students, accountants, entrepreneurs and business owners. The Advanced Taxation & Litigation Course is meant for people who already handle returns, such as advocates, tax consultants and practitioners.',
    },
    {
      q: 'Will I practise on the FBR IRIS portal?',
      a: 'Yes. PTCA courses are practical: registration (NTN and STRN), return filing and related workflows on FBR IRIS are part of the training, so learners see the actual screens they will use at work.',
    },
    {
      q: 'Do PTCA courses follow the latest Finance Act?',
      a: 'Tax law in Pakistan changes with each annual Finance Act and through FBR notifications. PTCA mentors are practising professionals who work with the current law day to day, and the courses train you to check the latest Finance Act and FBR notifications yourself.',
    },
    {
      q: `Is a certificate awarded to students from ${city.name}?`,
      a: 'Each PTCA course leads to its named PTCA certificate, such as the Certified Sales Tax Specialist Course or the Foundation Certification in Tax & Corporate Course. It is an academy certificate, not a government licence.',
    },
  ];
  const start = hash(city.slug) % pool.length;
  return [pool[start], pool[(start + 1) % pool.length]];
}

function enrolFaq(city: City, campus: boolean): CityFaq {
  return {
    q: `How do I enrol from ${city.name}?`,
    a: campus
      ? 'Fill in the online enrolment form, message admissions on WhatsApp, or visit the PECHS campus. Admissions will confirm the next batch, timings and fee.'
      : 'Fill in the online enrolment form or message PTCA admissions on WhatsApp. Admissions will confirm the next online or hybrid batch, class timings and fee.',
  };
}

let cache: CityPageModel[] | null = null;

/** All publishable city pages, validated. */
export function getCityPages(): CityPageModel[] {
  if (cache) return cache;
  const errors: string[] = [];
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  const models = CITY_PAGES.map((content) => {
    const city = cityBySlug(content.slug);
    if (!city) throw new Error(`[cityPages] ${content.slug} is not in the city registry`);
    if (city.hub !== city.slug) errors.push(`${content.slug}: has content but is not a hub in the registry`);
    const province = PROVINCES[city.province];

    const title = buildTitle(city.name);
    const description = content.description.trim();
    if (title.length > TITLE_MAX) errors.push(`${city.slug}: title ${title.length} > ${TITLE_MAX}`);
    if (description.length > DESCRIPTION_MAX) errors.push(`${city.slug}: description ${description.length} > ${DESCRIPTION_MAX}`);
    if (description.length < 110) errors.push(`${city.slug}: description too short (${description.length})`);
    if (!description.toLowerCase().includes(city.name.toLowerCase()))
      errors.push(`${city.slug}: description must mention ${city.name}`);
    if (titles.has(title)) errors.push(`${city.slug}: duplicate title`);
    if (descriptions.has(description)) errors.push(`${city.slug}: duplicate description`);
    titles.add(title);
    descriptions.add(description);
    if (content.faqs.length < 3) errors.push(`${city.slug}: needs at least 3 city FAQs`);

    return {
      city,
      province,
      content,
      path: cityPath(city.slug),
      title,
      description,
      h1: buildH1(city.name),
      breadcrumbTitle: `Taxation Institute in ${city.name}`,
      ogTitle: title,
      faqs: [
        ...content.faqs,
        provinceFaq(city, province),
        ...generalFaqs(city),
        enrolFaq(city, Boolean(content.campus)),
      ],
      nearby: [] as City[],
      towns: townsServedBy(city.slug),
    };
  });

  const published = new Set(models.map((m) => m.city.slug));
  for (const m of models) {
    m.nearby = m.content.nearby
      .filter((slug) => published.has(slug))
      .map((slug) => cityBySlug(slug)!)
      .filter(Boolean);
    for (const slug of m.content.nearby) {
      if (!cityBySlug(slug)) errors.push(`${m.city.slug}: unknown nearby city ${slug}`);
    }
  }

  if (errors.length) throw new Error(`[cityPages] SEO validation failed:\n - ${errors.join('\n - ')}`);
  cache = models;
  return models;
}

/** Status of every registry city, for the directory and the SEO inventory. */
export function cityStatuses() {
  const published = new Set(getCityPages().map((m) => m.city.slug));
  return CITIES.map((city) => {
    const isHub = city.hub === city.slug;
    const status = published.has(city.slug)
      ? ('published' as const)
      : isHub
        ? ('pending-content' as const)
        : published.has(city.hub)
          ? ('served-by-hub' as const)
          : ('pending-hub' as const);
    return { city, status, hubPath: published.has(city.hub) ? cityPath(city.hub) : null };
  });
}

export const HUB_COUNT = HUBS.length;
