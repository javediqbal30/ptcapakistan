/**
 * Central city registry for the location landing pages.
 *
 * Every city from the national list lives here exactly once. A city is either:
 * - a HUB: it has its own page at /taxation-institute-in-<slug>/ with unique,
 *   verifiable local content (see src/data/cityPages.ts), or
 * - SERVED by a nearby hub: it has no page of its own (that would be a thin,
 *   near-duplicate doorway page) and is listed on its hub's page and in the
 *   directory at /taxation-training-pakistan/.
 *
 * To promote a city to a hub, write its content in cityPages.ts and add its
 * slug to HUB_SLUGS below; the build validates everything else.
 */

export type ProvinceId = 'punjab' | 'sindh' | 'kp' | 'balochistan' | 'islamabad' | 'gb' | 'ajk';

export interface Province {
  id: ProvinceId;
  name: string;
  /** Who collects sales tax on services there - stated only where certain. */
  servicesTaxAuthority: string;
  /** One honest paragraph on what this means for a tax learner. */
  taxNote: string;
}

export const PROVINCES: Record<ProvinceId, Province> = {
  punjab: {
    id: 'punjab',
    name: 'Punjab',
    servicesTaxAuthority: 'Punjab Revenue Authority (PRA)',
    taxNote:
      'Businesses in Punjab deal with two tax administrations at once: the Federal Board of Revenue (FBR) for income tax and sales tax on goods, and the Punjab Revenue Authority (PRA) for sales tax on services under the Punjab Sales Tax on Services Act, 2012. Knowing which return goes where - and how input tax interacts between the two - is a practical skill employers look for.',
  },
  sindh: {
    id: 'sindh',
    name: 'Sindh',
    servicesTaxAuthority: 'Sindh Revenue Board (SRB)',
    taxNote:
      'In Sindh, sales tax on services is administered by the Sindh Revenue Board (SRB) under the Sindh Sales Tax on Services Act, 2011, while income tax and sales tax on goods remain with the FBR. Service providers, contractors and their accountants regularly need to file with both.',
  },
  kp: {
    id: 'kp',
    name: 'Khyber Pakhtunkhwa',
    servicesTaxAuthority: 'Khyber Pakhtunkhwa Revenue Authority (KPRA)',
    taxNote:
      'In Khyber Pakhtunkhwa, sales tax on services is collected by the Khyber Pakhtunkhwa Revenue Authority (KPRA), alongside the FBR for income tax and sales tax on goods. Parts of the province, such as the former PATA and FATA areas, have also had special tax treatment that recent Finance Acts have been changing - which makes up-to-date training especially useful.',
  },
  balochistan: {
    id: 'balochistan',
    name: 'Balochistan',
    servicesTaxAuthority: 'Balochistan Revenue Authority (BRA)',
    taxNote:
      'In Balochistan, sales tax on services is administered by the Balochistan Revenue Authority (BRA), while income tax and sales tax on goods are federal matters handled by the FBR. Trade, mining, fisheries and port-linked businesses each bring their own withholding and documentation questions.',
  },
  islamabad: {
    id: 'islamabad',
    name: 'Islamabad Capital Territory',
    servicesTaxAuthority: 'Federal Board of Revenue (FBR)',
    taxNote:
      'Islamabad Capital Territory has no provincial revenue authority: sales tax on services in the ICT is administered by the FBR itself, alongside income tax and sales tax on goods. That makes federal law the whole picture for many Islamabad businesses.',
  },
  gb: {
    id: 'gb',
    name: 'Gilgit-Baltistan',
    servicesTaxAuthority: 'Gilgit-Baltistan tax administration',
    taxNote:
      'Tax arrangements in Gilgit-Baltistan differ from the rest of Pakistan in several respects, and some federal levies apply differently or not at all. PTCA courses teach the federal framework (Income Tax Ordinance, 2001 and Sales Tax Act, 1990) used across Pakistan; learners working on GB matters should confirm local applicability case by case.',
  },
  ajk: {
    id: 'ajk',
    name: 'Azad Jammu & Kashmir',
    servicesTaxAuthority: 'AJK tax administration',
    taxNote:
      'Azad Jammu & Kashmir has its own tax administration, separate from the FBR. PTCA courses teach the federal framework used across Pakistan, which is directly useful for AJK residents who work with Pakistani businesses, file in Pakistan or serve clients across the border; local AJK applicability should be confirmed case by case.',
  },
};

export const PROVINCE_ORDER: ProvinceId[] = ['punjab', 'sindh', 'kp', 'balochistan', 'islamabad', 'gb', 'ajk'];

export interface City {
  name: string;
  slug: string;
  province: ProvinceId;
  /** Slug of the hub page that covers this city (equals `slug` for hubs). */
  hub: string;
}

/** URL-safe slug: lowercase words joined by hyphens. */
export const citySlug = (name: string): string =>
  name
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/** Path of a hub page. */
export const cityPath = (slug: string): string => `/taxation-institute-in-${slug}/`;

/**
 * Province -> hub city -> towns it serves. Hubs are listed first as their own
 * key. Every city of the national list appears exactly once.
 */
const MAP: Record<ProvinceId, Record<string, string[]>> = {
  punjab: {
    Lahore: ['Kasur', 'Ferozewala', 'Pattoki', 'Kot Radha Kishan', 'Phool Nagar'],
    Faisalabad: ['Jhang', 'Chiniot', 'Gojra', 'Samundri', 'Jaranwala', 'Kamalia', 'Toba Tek Singh'],
    Rawalpindi: ['Wah', 'Taxila', 'Attock', 'Chakwal', 'Gujar Khan'],
    Gujranwala: ['Kamoke', 'Hafizabad', 'Wazirabad', 'Gujranwala Cantonment', 'Ludhewala Waraich'],
    Multan: ['Khanewal', 'Muzaffargarh', 'Shujabad', 'Mian Channu', 'Lodhran', 'Vehari', 'Burewala', 'Mailsi', 'Kot Addu', 'Alipur', 'Jatoi'],
    Sargodha: ['Khushab', 'Bhalwal', 'Jauharabad', 'Mianwali', 'Bhakkar'],
    Sialkot: ['Daska', 'Sambrial', 'Pasrur', 'Narowal', 'Shakargarh'],
    Bahawalpur: ['Ahmadpur East', 'Hasilpur', 'Bahawalnagar', 'Chishtian', 'Haroonabad'],
    Sahiwal: ['Okara', 'Pakpattan', 'Arifwala', 'Chichawatni', 'Dipalpur', 'Haveli Lakha', 'Renala Khurd'],
    Gujrat: ['Jhelum', 'Kharian', 'Lala Musa', 'Mandi Bahauddin', 'Jalalpur Jattan'],
    Sheikhupura: ['Muridke', 'Kot Abdul Malik', 'Farooqabad', 'Sangla Hill'],
    'Rahim Yar Khan': ['Sadiqabad', 'Khanpur'],
    'Dera Ghazi Khan': ['Rajanpur', 'Jampur', 'Taunsa', 'Layyah'],
  },
  sindh: {
    Karachi: [],
    Hyderabad: ['Kotri', 'Tando Allahyar', 'Tando Muhammad Khan', 'Tando Adam', 'Bolhari', 'Badin'],
    Sukkur: ['Khairpur', 'Shikarpur', 'Jacobabad', 'Ghotki'],
    Larkana: ['Kambar', 'Shahdadkot', 'Dadu'],
    Nawabshah: ['Moro', 'Shahdadpur'],
    'Mirpur Khas': ['Umerkot'],
  },
  kp: {
    Peshawar: ['Nowshera', 'Charsadda', 'Shabqadar'],
    Mardan: ['Swabi'],
    Abbottabad: ['Mansehra'],
    'Dera Ismail Khan': [],
    Mingora: ['Kabal', 'Barikot'],
    Kohat: [],
  },
  balochistan: {
    Quetta: ['Chaman', 'Pishin', 'Mastung', 'Ziarat', 'Sibi', 'Zhob', 'Loralai', 'Nushki', 'Dalbandin', 'Kharan', 'Dera Murad Jamali'],
    Hub: ['Lasbela'],
    Gwadar: ['Pasni', 'Ormara'],
    Turbat: ['Panjgur'],
    Khuzdar: ['Kalat', 'Awaran'],
  },
  islamabad: {
    Islamabad: [],
  },
  gb: {
    Gilgit: ['Hunza', 'Aliabad', 'Karimabad', 'Nagar', 'Danyor', 'Gahkuch', 'Chilas', 'Astore'],
    Skardu: ['Khaplu', 'Shigar'],
  },
  ajk: {
    Muzaffarabad: ['Hattian Bala', 'Athmuqam', 'Bagh', 'Dhirkot', 'Rawalakot', 'Palandri', 'Hajira', 'Forward Kahuta'],
    Mirpur: ['Kotli', 'Bhimber', 'Dadyal', 'Chakswari', 'Sehnsa'],
  },
};

export const CITIES: City[] = PROVINCE_ORDER.flatMap((province) =>
  Object.entries(MAP[province]).flatMap(([hubName, towns]) => {
    const hub = citySlug(hubName);
    return [
      { name: hubName, slug: hub, province, hub },
      ...towns.map((name) => ({ name, slug: citySlug(name), province, hub })),
    ];
  }),
);

export const HUBS: City[] = CITIES.filter((c) => c.slug === c.hub);

export const cityBySlug = (slug: string): City | undefined => CITIES.find((c) => c.slug === slug);

/** Towns served by a hub page (excluding the hub itself). */
export const townsServedBy = (hub: string): City[] => CITIES.filter((c) => c.hub === hub && c.slug !== hub);

// --- Build-time integrity checks -------------------------------------------
{
  const seen = new Set<string>();
  for (const c of CITIES) {
    if (seen.has(c.slug)) throw new Error(`[cities] Duplicate city slug: ${c.slug}`);
    seen.add(c.slug);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug)) throw new Error(`[cities] Bad slug: ${c.slug}`);
  }
}
