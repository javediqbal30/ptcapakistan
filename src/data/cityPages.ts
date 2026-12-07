/**
 * Unique content for each hub city page (/taxation-institute-in-<slug>/).
 *
 * Editorial rules (anti-doorway):
 * - Only verifiable facts. PTCA's only physical campus is in Karachi; never
 *   imply a branch, address, faculty or results in another city.
 * - FBR / SECP office mentions are limited to cities confirmed on official
 *   sources (FBR field-office pages; SECP company registration offices).
 * - No ratings, rankings, testimonials, statistics or job guarantees.
 * - Each page has its own lead, local context, audience, access and FAQs.
 *
 * Metadata limits are enforced at build time in src/lib/cityPages.ts.
 */

import { PUNJAB_PAGES } from './cityPagesPunjab';
import { OTHER_PAGES } from './cityPagesOther';

export interface CityFaq {
  q: string;
  a: string;
}

export interface CityPageContent {
  slug: string;
  /** Meta description: unique, <= 150 characters. */
  description: string;
  /** Answer-first opening paragraph (shown under the H1). */
  lead: string;
  /** Local economic and tax context, 2-3 short paragraphs. */
  context: string[];
  /** Verified sentence about FBR field offices in the city, if any. */
  fbrOffice?: string;
  /** True only for cities with an SECP Company Registration Office. */
  secpOffice?: boolean;
  /** Who typically studies tax from this city. */
  audience: string;
  /** How students from this city attend PTCA (honest about distance). */
  access: string;
  /** Local career angle (no guarantees). */
  careers: string;
  /** City-specific FAQs (3-4). Province and general FAQs are added by the template. */
  faqs: CityFaq[];
  /** Nearby hub slugs to link to. */
  nearby: string[];
  /** Karachi only: physical classes at the PTCA campus. */
  campus?: boolean;
}

const PILOT_PAGES: CityPageContent[] = [
  // ------------------------------------------------------------- Karachi
  {
    slug: 'karachi',
    campus: true,
    description:
      'Practical income tax, sales tax and corporate law courses at the PTCA campus in PECHS, Karachi. Physical, online and hybrid classes. Enrol today.',
    lead:
      'Prime Tax & Corporate Academy (PTCA) is a Karachi-based taxation and corporate training institute. Its campus at PECHS Block 6, Shahrah-e-Faisal runs practical courses in income tax, sales tax, tax litigation and corporate secretarial practice, with physical, online and hybrid batches.',
    context: [
      "Karachi is Pakistan's largest commercial city and its main port. The head offices of many banks, listed companies, importers, exporters and multinationals are here, which creates steady demand for people who can handle withholding tax, sales tax returns, audits and corporate filings.",
      'The city sits under two tax systems at once: the FBR for income tax and sales tax on goods, and the Sindh Revenue Board for sales tax on services. Much of the practical work in Karachi firms is reconciling the two.',
    ],
    fbrOffice:
      "Karachi hosts several FBR field offices, including the Large Taxpayers' Office, the Corporate Tax Office and Regional Tax Offices.",
    secpOffice: true,
    audience:
      'In Karachi, PTCA classes typically bring together commerce graduates, accountants from trading and manufacturing firms, junior lawyers interested in tax litigation, and business owners who want to understand their own filings.',
    access:
      'Karachi students can attend in person at the PECHS campus, join live online classes, or mix both in a hybrid schedule. Physical classes are the easiest way to practise on FBR IRIS with a mentor beside you.',
    careers:
      "Karachi's concentration of tax consultancies, audit firms, corporate legal departments and SRB-registered service providers gives trained learners a wide range of employers to approach.",
    faqs: [
      {
        q: 'Where is the PTCA campus in Karachi?',
        a: 'Office No. 301, Plot 1/6-C, PECHS Block 6, Shahrah-e-Faisal, Karachi 75500. It is easy to reach from Shahrah-e-Faisal, Nursery and Tariq Road.',
      },
      {
        q: 'Can I attend some classes in person and the rest online in Karachi?',
        a: 'Yes. Most PTCA taxation and corporate courses are offered in physical, online and hybrid modes, so Karachi students can switch to online sessions when needed. Confirm the batch schedule with admissions.',
      },
      {
        q: 'Do PTCA courses cover Sindh Revenue Board (SRB) returns?',
        a: 'Yes, as part of the wider syllabus. The Foundation in Tax & Corporate Course covers FBR IRIS and provincial authorities, and the Advanced Taxation & Litigation Course has a module on federal and provincial sales tax requirements.',
      },
    ],
    nearby: ['hub', 'hyderabad', 'sukkur', 'lahore'],
  },

  // -------------------------------------------------------------- Lahore
  {
    slug: 'lahore',
    description:
      'Learn income tax, sales tax and corporate compliance with PTCA. Live online and hybrid taxation courses for students in Lahore. Talk to admissions.',
    lead:
      'Students in Lahore can join Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes. PTCA teaches practical income tax, sales tax, tax litigation and corporate law from its Karachi campus, with hands-on work on the FBR IRIS portal.',
    context: [
      "Lahore is Punjab's provincial capital and one of Pakistan's largest business centres, with a broad base of trading houses, manufacturers, software and services companies, and a large community of accountants and lawyers around the Lahore High Court.",
      'The Punjab Revenue Authority, which administers sales tax on services in the province, is headquartered in Lahore. Lahore businesses therefore deal with PRA for services and the FBR for income tax and sales tax on goods.',
    ],
    fbrOffice:
      "Lahore hosts several FBR field offices, including a Large Taxpayers' Office, a Corporate Tax Office and a Regional Tax Office.",
    secpOffice: true,
    audience:
      'Lahore learners often include accountants in growing SMEs, advocates who want to take on tax appeals, and graduates aiming for tax and audit firms in the city.',
    access:
      'PTCA has no campus in Lahore. Lahore students attend live online classes taught from Karachi, and can choose a hybrid plan if they visit Karachi for in-person sessions.',
    careers:
      'Trained learners in Lahore commonly look at roles in tax consultancies, chartered accountancy firms, corporate finance teams and law chambers handling tax matters.',
    faqs: [
      {
        q: 'Does PTCA have a campus or branch in Lahore?',
        a: "No. PTCA's only physical campus is in Karachi. Students in Lahore join the same courses through live online or hybrid classes.",
      },
      {
        q: 'Will a Lahore-based learner study Punjab Revenue Authority (PRA) matters?',
        a: 'Yes, alongside federal law. The Foundation in Tax & Corporate Course covers FBR IRIS and provincial authorities, and the Advanced Taxation & Litigation Course includes federal and provincial sales tax requirements.',
      },
      {
        q: 'Which PTCA course suits a Lahore advocate interested in tax cases?',
        a: 'The Advanced Taxation & Litigation Course is built for advocates, tax consultants and practitioners. It covers assessments, audits, appeals and representation before tax authorities.',
      },
    ],
    nearby: ['sheikhupura', 'gujranwala', 'faisalabad', 'sahiwal'],
  },

  // ----------------------------------------------------------- Islamabad
  {
    slug: 'islamabad',
    description:
      'Online and hybrid taxation and corporate law courses for students in Islamabad. Learn FBR IRIS, income tax and SECP compliance with PTCA mentors.',
    lead:
      "Learners in Islamabad can study with Prime Tax & Corporate Academy (PTCA) online or in a hybrid format. PTCA's courses cover income tax, sales tax, tax litigation and corporate secretarial practice, taught by practising professionals from its Karachi campus.",
    context: [
      "Islamabad is home to the headquarters of both the Federal Board of Revenue and the Securities and Exchange Commission of Pakistan, so many of the rules PTCA teaches - FBR notifications, IRIS procedures and SECP filing requirements - are issued here.",
      'The city also has a large services economy: consultancies, IT firms, NGOs, embassies-linked suppliers and government contractors, all of which face detailed withholding and services-tax obligations.',
    ],
    fbrOffice:
      "Islamabad hosts FBR headquarters as well as field offices including a Large Taxpayers' Office and a Regional Tax Office.",
    secpOffice: true,
    audience:
      'Islamabad learners often include finance staff of NGOs and consultancies, government-contract suppliers, IT entrepreneurs and graduates targeting compliance roles.',
    access:
      'PTCA has no campus in Islamabad. Islamabad students take live online classes from Karachi, or a hybrid plan that combines online study with in-person sessions in Karachi.',
    careers:
      'With regulators, consultancies and corporate offices concentrated in the capital, trained learners can explore tax, compliance and company-secretarial roles across Islamabad and Rawalpindi.',
    faqs: [
      {
        q: 'Is sales tax on services in Islamabad paid to a provincial authority?',
        a: 'No. Islamabad Capital Territory has no provincial revenue authority; sales tax on services in the ICT is administered by the FBR, alongside income tax and sales tax on goods.',
      },
      {
        q: 'Can I learn SECP company registration and annual filings online from Islamabad?',
        a: 'Yes. The Corporate Law and Secretarial Practices Course covers company incorporation and statutory filings with the SECP and is available online and in hybrid mode.',
      },
      {
        q: 'Does PTCA have an office in Islamabad?',
        a: "No. PTCA's only physical campus is in Karachi. Islamabad students study through live online or hybrid classes.",
      },
    ],
    nearby: ['rawalpindi', 'abbottabad', 'peshawar', 'muzaffarabad'],
  },

  // ------------------------------------------------------------ Peshawar
  {
    slug: 'peshawar',
    description:
      'Taxation and corporate courses for students in Peshawar: income tax, sales tax, FBR IRIS and litigation. Join PTCA online or hybrid. Enquire now.',
    lead:
      'Students and professionals in Peshawar can join Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes. PTCA offers practical training in income tax, sales tax, tax litigation and corporate law, delivered from its Karachi campus.',
    context: [
      "Peshawar is the provincial capital of Khyber Pakhtunkhwa and a long-standing trading centre, linked to cross-border trade with Afghanistan through the Torkham route. Traders, transporters and wholesalers here face constant questions on withholding tax, import documentation and sales tax registration.",
      'The Khyber Pakhtunkhwa Revenue Authority (KPRA), which collects sales tax on services in the province, is based in Peshawar, and the Peshawar High Court hears tax references from the region.',
    ],
    fbrOffice: 'The FBR has a Regional Tax Office in Peshawar.',
    secpOffice: true,
    audience:
      'Peshawar learners include accountants in trading and transport businesses, law graduates interested in tax practice, and young professionals preparing for consultancy work.',
    access:
      'PTCA has no campus in Peshawar. Students take the same courses through live online classes, or a hybrid plan with in-person sessions at the Karachi campus.',
    careers:
      'Trade-linked businesses, tax consultancies and law chambers in Peshawar regularly need people who can file returns, respond to notices and manage KPRA and FBR obligations.',
    faqs: [
      {
        q: 'Does PTCA have a branch in Peshawar?',
        a: "No. PTCA's only physical campus is in Karachi. Peshawar students join through live online or hybrid classes.",
      },
      {
        q: 'Are the former FATA and PATA tax exemptions covered?',
        a: 'PTCA courses teach the current federal framework. Because the special treatment of these areas has been changed by recent Finance Acts, the reliable approach is to check the latest Finance Act and FBR notifications for each case - a habit the courses build.',
      },
      {
        q: 'Which course should a Peshawar trader or accountant start with?',
        a: 'The Foundation in Tax & Corporate Course is a good starting point. Those handling sales tax registration and monthly returns can go straight to the Certified Sales Tax Specialist Course.',
      },
    ],
    nearby: ['mardan', 'kohat', 'islamabad', 'mingora'],
  },

  // -------------------------------------------------------------- Quetta
  {
    slug: 'quetta',
    description:
      'Study income tax, sales tax and corporate compliance from Quetta with PTCA. Practical online and hybrid courses with FBR IRIS training. Apply now.',
    lead:
      'Students in Quetta can study taxation and corporate law with Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes. Courses cover income tax, sales tax, FBR IRIS filing and tax litigation, taught from PTCA\'s Karachi campus.',
    context: [
      "Quetta is the provincial capital of Balochistan and the province's main commercial centre, serving trade routes towards Chaman and the Afghan border as well as mining, construction and agricultural businesses across the province.",
      'The Balochistan Revenue Authority, which administers sales tax on services, is based in Quetta, and the Balochistan High Court hears tax matters from across the province.',
    ],
    fbrOffice: 'The FBR has a Regional Tax Office in Quetta.',
    secpOffice: true,
    audience:
      'Quetta learners include accountants in trading, mining and construction firms, government-contract suppliers, and graduates who want a practical skill that is in short supply locally.',
    access:
      'PTCA has no campus in Quetta. Students attend live online classes, which avoids travel, or choose a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Because qualified tax staff are relatively scarce in Balochistan, practical skills in return filing, withholding and sales tax compliance are valued by businesses and consultancies in Quetta.',
    faqs: [
      {
        q: 'Does PTCA have a campus in Quetta?',
        a: "No. PTCA's only physical campus is in Karachi. Quetta students join the same courses through live online or hybrid classes.",
      },
      {
        q: 'Is a stable internet connection enough to take PTCA courses from Quetta?',
        a: 'Yes. Live online classes need a laptop or desktop and a reliable connection. A computer is recommended over a phone because practical sessions involve working on FBR IRIS.',
      },
      {
        q: 'Do the courses help with government-contract withholding tax?',
        a: 'Yes. Withholding taxes - including withholding agents, exemptions and withholding statements - are covered in the Advanced Taxation & Litigation Course, and sales-tax withholding is part of the Foundation in Tax & Corporate Course.',
      },
    ],
    nearby: ['khuzdar', 'hub', 'karachi', 'sukkur'],
  },
];

/** All hub pages: pilot batch + batch 2 (Punjab, then other provinces). */
export const CITY_PAGES: CityPageContent[] = [...PILOT_PAGES, ...PUNJAB_PAGES, ...OTHER_PAGES];

export const cityPageBySlug = (slug: string) => CITY_PAGES.find((p) => p.slug === slug);
