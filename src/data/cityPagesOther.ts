import type { CityPageContent } from './cityPages';

/** Sindh, KP, Balochistan, GB and AJK hub pages (batch 2). Same rules as cityPages.ts. */
export const OTHER_PAGES: CityPageContent[] = [
  // ---------------------------------------------------------------- Sindh
  {
    slug: 'hyderabad',
    description:
      'Taxation courses for students in Hyderabad, Sindh: income tax, sales tax, SRB and FBR IRIS. Study online or hybrid with PTCA, close to Karachi.',
    lead:
      "Students in Hyderabad can join Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes. Because Hyderabad is close to Karachi by motorway, a hybrid plan with some in-person sessions at PTCA's Karachi campus is realistic for many learners.",
    context: [
      "Hyderabad is Sindh's second-largest city, with an industrial area, a large wholesale and retail trade, and educational institutions in and around the city, including the University of Sindh at nearby Jamshoro.",
      'Like Karachi, Hyderabad businesses work with both the FBR and the Sindh Revenue Board, so returns and registrations for goods and services often have to be handled side by side.',
    ],
    fbrOffice: 'The FBR has a Regional Tax Office in Hyderabad.',
    audience:
      'Hyderabad learners include accountants in trading and manufacturing businesses, law graduates, and students who want Karachi-standard training without moving.',
    access:
      'PTCA has no campus in Hyderabad. Learners study live online, and many can choose a hybrid plan that adds in-person sessions at the PECHS campus in Karachi.',
    careers:
      'Trained learners in Hyderabad can look for roles in local businesses and consultancies, and in Karachi firms that hire people able to commute or work remotely.',
    faqs: [
      {
        q: 'Can I attend some classes in Karachi from Hyderabad?',
        a: 'Yes. Hybrid plans combine live online study with in-person sessions at the PECHS campus in Karachi. Ask admissions which batches offer in-person sessions that suit you.',
      },
      {
        q: 'Do PTCA courses cover Sindh Revenue Board obligations?',
        a: 'Yes, as part of the wider syllabus. The Foundation in Tax & Corporate Course covers FBR IRIS and provincial authorities, and the Advanced Taxation & Litigation Course includes federal and provincial sales tax requirements.',
      },
      {
        q: 'Is there a PTCA campus in Hyderabad?',
        a: "No. PTCA's only campus is in Karachi. Hyderabad learners study online or hybrid.",
      },
    ],
    nearby: ['karachi', 'nawabshah', 'mirpur-khas', 'sukkur'],
  },
  {
    slug: 'sukkur',
    description:
      'Practical income tax, sales tax and SECP courses for learners in Sukkur. Join PTCA live online or hybrid and practise on FBR IRIS. Apply today.',
    lead:
      'Learners in Sukkur can study with Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes covering income tax, sales tax, tax litigation and corporate law.',
    context: [
      'Sukkur is the commercial centre of upper Sindh, around the Sukkur Barrage, with trade in dates, rice and other agricultural produce from surrounding districts such as Khairpur, Shikarpur and Ghotki. A Sindh High Court bench sits in the city.',
      'Traders, rice and date processors, and contractors in the region regularly need help with withholding tax, sales tax registration and SRB services tax.',
    ],
    fbrOffice: 'The FBR has a Regional Tax Office in Sukkur.',
    secpOffice: true,
    audience:
      'Sukkur learners include accountants in trading and processing businesses, advocates at the Sukkur bench, and graduates of local universities.',
    access:
      'PTCA has no campus in Sukkur. Students join live online classes or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Trading houses, processors and consultancies across upper Sindh need people with practical filing and compliance skills.',
    faqs: [
      {
        q: 'Can I register companies through the SECP office in Sukkur after the corporate course?',
        a: 'The Corporate Law and Secretarial Practices Course teaches incorporation and statutory filings. Sukkur has an SECP Company Registration Office, and most filings are now made online.',
      },
      {
        q: 'Which course suits an advocate in Sukkur?',
        a: 'The Advanced Taxation & Litigation Course, which covers notices, assessments, appeals and stay applications.',
      },
      {
        q: 'Does PTCA have an office in Sukkur?',
        a: "No. PTCA's only campus is in Karachi; Sukkur learners study online or hybrid.",
      },
    ],
    nearby: ['larkana', 'rahim-yar-khan', 'nawabshah', 'hyderabad'],
  },
  {
    slug: 'larkana',
    description:
      'Income tax and sales tax training for students in Larkana. Learn FBR IRIS filing and compliance with PTCA through online or hybrid classes.',
    lead:
      'Students in Larkana can join Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes for practical training in income tax, sales tax and corporate compliance.',
    context: [
      'Larkana is a divisional centre in northern Sindh with an economy built on rice and other agriculture, rice milling and trade, and a growing student population around its medical and other higher-education institutions.',
      'Rice millers and traders deal with sales tax on goods, withholding on purchases and the difference between agricultural and business income, while service providers register with the Sindh Revenue Board.',
    ],
    audience:
      'Larkana learners include graduates seeking practical skills, accountants in rice mills and trading firms, and business owners documenting their accounts.',
    access:
      'PTCA has no campus in Larkana. Students study through live online classes or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Mills, traders and local consultancies need people who can handle returns, registrations and monthly compliance.',
    faqs: [
      {
        q: 'Is PTCA suitable for beginners in Larkana?',
        a: 'Yes. The Foundation in Tax & Corporate Course is an introductory programme, open to students, accountants and business owners.',
      },
      {
        q: 'Can rice-mill accountants learn sales tax filing online?',
        a: 'Yes. The Certified Sales Tax Specialist Course covers registration, invoicing, monthly returns, refunds and notices, and is available online.',
      },
      {
        q: 'Is there a PTCA branch in Larkana?',
        a: "No. PTCA's only campus is in Karachi; Larkana learners join online or hybrid.",
      },
    ],
    nearby: ['sukkur', 'nawabshah', 'hyderabad', 'karachi'],
  },
  {
    slug: 'nawabshah',
    description:
      'Taxation courses for learners in Nawabshah (Shaheed Benazirabad): income tax, sales tax and FBR IRIS. Study online or hybrid with PTCA.',
    lead:
      'Learners in Nawabshah (Shaheed Benazirabad) can join Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes to learn practical income tax, sales tax and corporate compliance.',
    context: [
      'Nawabshah, in Shaheed Benazirabad district, is a central Sindh city whose economy rests on sugarcane, cotton and other agriculture, sugar mills and trade, with an engineering university that draws students from across the province.',
      'Sugar mills, ginners and traders here need staff who understand sales tax, withholding on crop purchases and the documentation that comes with formal supply chains.',
    ],
    audience:
      'Nawabshah learners include engineering and commerce graduates, accountants in mills and trading firms, and business owners.',
    access:
      'PTCA has no campus in Nawabshah. Students take live online classes or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Mills, traders and consultancies in central Sindh need people who can manage returns, sales tax and withholding.',
    faqs: [
      {
        q: 'Can engineering graduates in Nawabshah join a tax course?',
        a: 'Yes. No commerce background is needed for the Foundation in Tax & Corporate Course, which starts from the basics.',
      },
      {
        q: 'How do Nawabshah students attend practical sessions?',
        a: 'Practical work on FBR IRIS is done in live online classes, so you can follow along on your own laptop.',
      },
      {
        q: 'Does PTCA have a campus in Nawabshah?',
        a: "No. PTCA's only campus is in Karachi; learners here study online or hybrid.",
      },
    ],
    nearby: ['hyderabad', 'sukkur', 'larkana', 'mirpur-khas'],
  },
  {
    slug: 'mirpur-khas',
    description:
      'Learn income tax, sales tax and FBR IRIS filing from Mirpur Khas with PTCA. Practical online and hybrid courses for students and businesses.',
    lead:
      'Students in Mirpur Khas can study with Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes covering income tax, sales tax and corporate compliance.',
    context: [
      'Mirpur Khas is a divisional centre in lower Sindh, known for its mango orchards and agricultural markets, and it serves as a gateway towards Umerkot and the Thar region.',
      'Agricultural traders, transporters and suppliers to development projects in the region face withholding, sales tax registration and SRB services tax questions.',
    ],
    audience:
      'Mirpur Khas learners include graduates, accountants in trading and transport businesses, and suppliers to regional projects.',
    access:
      'PTCA has no campus in Mirpur Khas. Learners join live online classes or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Local businesses and consultancies, and suppliers to projects in the region, need people with practical compliance skills.',
    faqs: [
      {
        q: 'Can a supplier to projects in the Thar region learn withholding rules?',
        a: 'Yes. Withholding taxes, including withholding agents and statements, are covered in the Advanced Taxation & Litigation Course.',
      },
      {
        q: 'Is online study practical from Mirpur Khas?',
        a: 'Yes. A laptop and a stable connection are enough to attend live classes and practical sessions.',
      },
      {
        q: 'Is there a PTCA campus in Mirpur Khas?',
        a: "No. PTCA's only campus is in Karachi; learners here study online or hybrid.",
      },
    ],
    nearby: ['hyderabad', 'nawabshah', 'karachi', 'sukkur'],
  },

  // ------------------------------------------------------------------- KP
  {
    slug: 'mardan',
    description:
      'Taxation and corporate courses for students in Mardan: income tax, sales tax, KPRA and FBR IRIS. Join PTCA online or hybrid. Enquire now.',
    lead:
      'Students in Mardan can join Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes to build practical skills in income tax, sales tax and corporate law.',
    context: [
      "Mardan is one of Khyber Pakhtunkhwa's largest cities, with an economy based on tobacco, sugarcane and other agriculture, agri-processing and trade, and a large university student population.",
      'Businesses in Mardan register with the FBR for income tax and sales tax on goods, and with the Khyber Pakhtunkhwa Revenue Authority for services.',
    ],
    audience:
      'Mardan learners include university graduates, accountants in agri-processing and trading businesses, and law students.',
    access:
      'PTCA has no campus in Mardan. Students study live online, or follow a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Local businesses and Peshawar-based consultancies need people who can file returns and manage sales tax and KPRA obligations.',
    faqs: [
      {
        q: 'Is PTCA a good fit for graduates in Mardan?',
        a: 'Yes. The Foundation in Tax & Corporate Course is designed as a practical starting point for students and graduates.',
      },
      {
        q: 'Do the courses cover KPRA services tax?',
        a: 'Provincial sales tax is covered within the wider syllabus: the Foundation course covers FBR IRIS and provincial authorities, and the Advanced course includes provincial sales tax requirements.',
      },
      {
        q: 'Does PTCA have a branch in Mardan?',
        a: "No. PTCA's only campus is in Karachi; Mardan learners study online or hybrid.",
      },
    ],
    nearby: ['peshawar', 'mingora', 'abbottabad', 'islamabad'],
  },
  {
    slug: 'abbottabad',
    description:
      'Practical taxation courses for students in Abbottabad: income tax, sales tax, FBR IRIS and appeals. Study with PTCA online or hybrid. Apply now.',
    lead:
      'Students in Abbottabad can study with Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes covering income tax, sales tax, tax litigation and corporate law.',
    context: [
      'Abbottabad is the main city of the Hazara region and a well-known education centre, with schools, colleges, medical and engineering institutions, plus a tourism economy linked to the Galiyat and northern areas.',
      'Hotels, guest houses, schools and traders in the region deal with income tax, withholding and KPRA services tax, which creates local demand for practical tax knowledge.',
    ],
    fbrOffice: 'The FBR has a Regional Tax Office in Abbottabad.',
    audience:
      'Abbottabad learners include graduates of local universities, accountants in hospitality and education businesses, and professionals moving into consultancy.',
    access:
      'PTCA has no campus in Abbottabad. Learners attend live online classes or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Hospitality, education and trading businesses in Hazara, and consultancies in Islamabad and Rawalpindi, offer routes for trained learners.',
    faqs: [
      {
        q: 'Are tax courses useful for hotel and guest-house businesses in Abbottabad?',
        a: 'Yes. Income tax, withholding and provincial services tax obligations apply to hospitality businesses, and PTCA courses build the filing and compliance skills to manage them.',
      },
      {
        q: 'Can students in Abbottabad study alongside university?',
        a: 'Live online batches make this possible for many students; ask admissions about batch timings.',
      },
      {
        q: 'Is there a PTCA campus in Abbottabad?',
        a: "No. PTCA's only campus is in Karachi; Abbottabad learners study online or hybrid.",
      },
    ],
    nearby: ['islamabad', 'rawalpindi', 'mardan', 'muzaffarabad'],
  },
  {
    slug: 'dera-ismail-khan',
    description:
      'Income tax and sales tax training for learners in Dera Ismail Khan. Join PTCA online or hybrid for practical FBR IRIS and compliance skills.',
    lead:
      'Learners in Dera Ismail Khan can join Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes for practical training in income tax, sales tax and corporate compliance.',
    context: [
      'Dera Ismail Khan is the main city of southern Khyber Pakhtunkhwa, with an agricultural economy known for dates and other produce, trade with neighbouring Punjab and Balochistan, and a large university community.',
      'Traders, contractors and agri-businesses in the region deal with withholding tax, sales tax registration and KPRA services tax.',
    ],
    audience:
      'Dera Ismail Khan learners include university graduates, accountants in trading and contracting firms, and business owners.',
    access:
      'PTCA has no campus in Dera Ismail Khan. Students take live online classes or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Contractors, traders and consultancies in southern KP need people with practical filing and compliance skills.',
    faqs: [
      {
        q: 'Can contractors in Dera Ismail Khan learn withholding and sales tax?',
        a: 'Yes. Withholding taxes are covered in the Advanced Taxation & Litigation Course, and sales tax registration and returns in the Certified Sales Tax Specialist Course.',
      },
      {
        q: 'Do I need to travel for any part of the course?',
        a: 'No. Courses can be completed online; travel to Karachi is only needed if you choose a hybrid plan.',
      },
      {
        q: 'Does PTCA have an office in Dera Ismail Khan?',
        a: "No. PTCA's only campus is in Karachi; learners here study online or hybrid.",
      },
    ],
    nearby: ['dera-ghazi-khan', 'kohat', 'peshawar', 'multan'],
  },
  {
    slug: 'mingora',
    description:
      'Tax courses for learners in Mingora, Swat: income tax, sales tax, FBR IRIS and changing ex-PATA rules. Study online or hybrid with PTCA.',
    lead:
      'Learners in Mingora and across Swat can join Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes to learn practical income tax, sales tax and corporate compliance.',
    context: [
      'Mingora is the main city of the Swat valley, with an economy built on tourism and hospitality, trade, agriculture and small industry.',
      'Swat was part of the former Provincially Administered Tribal Areas (PATA), where special tax treatment applied for years and has been changed through recent Finance Acts. Businesses here need to know what applies now, not what applied before.',
    ],
    audience:
      'Mingora learners include accountants in hospitality and trading businesses, graduates, and business owners adjusting to changing tax rules.',
    access:
      'PTCA has no campus in Mingora. Students join live online classes or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'As more businesses in Swat come into the regular tax system, demand is growing for people who can register taxpayers and file returns.',
    faqs: [
      {
        q: 'Do PTCA courses explain the end of ex-PATA exemptions?',
        a: 'PTCA courses teach the current federal framework. Because the treatment of the former PATA region has changed through recent Finance Acts, the reliable approach is to check the latest Finance Act and FBR notifications for each case.',
      },
      {
        q: 'Can hotel staff in Swat learn tax compliance online?',
        a: 'Yes. Live online classes cover income tax, withholding and sales tax compliance relevant to hospitality businesses.',
      },
      {
        q: 'Is there a PTCA campus in Swat?',
        a: "No. PTCA's only campus is in Karachi; Swat learners study online or hybrid.",
      },
    ],
    nearby: ['mardan', 'peshawar', 'abbottabad', 'islamabad'],
  },
  {
    slug: 'kohat',
    description:
      'Practical income tax, sales tax and corporate courses for students in Kohat. Learn FBR IRIS filing with PTCA online or hybrid. Contact admissions.',
    lead:
      'Students in Kohat can study with Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes covering income tax, sales tax and corporate law.',
    context: [
      'Kohat is a divisional centre and cantonment city in southern Khyber Pakhtunkhwa, linked to the south by the Kohat Tunnel on the Indus Highway, with a science and technology university and oil and gas activity in the wider division.',
      'Contractors and suppliers serving energy, construction and government projects in the region need staff who understand withholding, sales tax and KPRA services tax.',
    ],
    audience:
      'Kohat learners include university graduates, accountants in contracting and supply businesses, and professionals preparing for consultancy work.',
    access:
      'PTCA has no campus in Kohat. Learners attend live online classes or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Contractors, suppliers and consultancies in the Kohat division need people with practical tax compliance skills.',
    faqs: [
      {
        q: 'Are PTCA courses useful for suppliers to energy projects near Kohat?',
        a: 'Yes. Withholding taxes and sales tax compliance - core issues for suppliers and contractors - are covered in PTCA courses.',
      },
      {
        q: 'Which course should a Kohat graduate start with?',
        a: 'The Foundation in Tax & Corporate Course (48-50 hours) is the introductory programme.',
      },
      {
        q: 'Does PTCA have a campus in Kohat?',
        a: "No. PTCA's only campus is in Karachi; learners here study online or hybrid.",
      },
    ],
    nearby: ['peshawar', 'dera-ismail-khan', 'mardan', 'islamabad'],
  },

  // ---------------------------------------------------------- Balochistan
  {
    slug: 'hub',
    description:
      'Tax courses for learners in Hub, Balochistan, minutes from Karachi: income tax, sales tax, BRA and FBR IRIS. Attend PTCA in person, online or hybrid.',
    lead:
      "Learners in Hub can join Prime Tax & Corporate Academy (PTCA) online, in a hybrid format, or - because Hub is next to Karachi - in person at PTCA's campus in PECHS, Karachi, if the commute suits them.",
    context: [
      'Hub, just across the Hub River from Karachi, is one of Balochistan\'s main industrial towns, with a large industrial estate whose factories supply markets in Karachi and beyond.',
      'Hub sits in Balochistan, so services tax there is administered by the Balochistan Revenue Authority, while neighbouring Karachi falls under the Sindh Revenue Board. Businesses operating on both sides of the boundary need to understand both.',
    ],
    audience:
      'Hub learners include factory accounts and admin staff, workers commuting to Karachi, and graduates seeking industrial or consultancy jobs.',
    access:
      'PTCA has no campus in Hub itself, but the Karachi campus at PECHS Block 6, Shahrah-e-Faisal, is within commuting distance for many Hub residents. Live online and hybrid batches are also available.',
    careers:
      'Factories in Hub and employers across Karachi need people who can handle sales tax, withholding and monthly compliance.',
    faqs: [
      {
        q: 'Can I attend PTCA classes in person from Hub?',
        a: 'Yes, if the commute suits you. PTCA runs physical classes at its Karachi campus in PECHS Block 6, Shahrah-e-Faisal. Online and hybrid options are available if daily travel is not practical.',
      },
      {
        q: 'My company has units in Hub and Karachi. Is that covered?',
        a: 'The courses cover federal law and provincial sales tax requirements, which helps you work with both the Balochistan Revenue Authority and the Sindh Revenue Board alongside the FBR.',
      },
      {
        q: 'Does PTCA have an office in Hub?',
        a: "No. PTCA's only campus is in Karachi, close to Hub.",
      },
    ],
    nearby: ['karachi', 'quetta', 'gwadar', 'khuzdar'],
  },
  {
    slug: 'gwadar',
    description:
      'Income tax, sales tax and corporate compliance courses for learners in Gwadar. Study with PTCA online or hybrid and practise on FBR IRIS.',
    lead:
      'Learners in Gwadar can join Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes for practical training in income tax, sales tax and corporate law.',
    context: [
      'Gwadar is a coastal city built around its deep-sea port and a long-standing fishing economy. Gwadar Port and its free zone have their own tax incentive regime, which sits alongside the general tax rules that apply to other businesses in the city.',
      'Port-linked businesses, contractors, fisheries traders and hospitality firms each have different obligations, which makes knowing when a special regime applies - and when it does not - a valuable skill.',
    ],
    audience:
      'Gwadar learners include staff of port-linked and construction businesses, fisheries traders, and graduates seeking work with new enterprises in the city.',
    access:
      'PTCA has no campus in Gwadar. Learners study through live online classes, or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Contractors, logistics and port-linked businesses in Gwadar need people with practical tax and corporate compliance skills.',
    faqs: [
      {
        q: 'Do PTCA courses cover the Gwadar free zone incentives?',
        a: 'The courses teach the general federal framework. Special regimes such as free zone incentives depend on specific notifications and conditions, which you should check case by case.',
      },
      {
        q: 'Can I study from Gwadar on a mobile connection?',
        a: 'A laptop with a stable connection is recommended for practical sessions on FBR IRIS; a phone alone is not ideal.',
      },
      {
        q: 'Does PTCA have a campus in Gwadar?',
        a: "No. PTCA's only campus is in Karachi; learners here study online or hybrid.",
      },
    ],
    nearby: ['turbat', 'hub', 'karachi', 'quetta'],
  },
  {
    slug: 'turbat',
    description:
      'Taxation courses for students in Turbat: income tax, sales tax, FBR IRIS and corporate compliance. Learn with PTCA through online or hybrid classes.',
    lead:
      'Students in Turbat can study with Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes covering income tax, sales tax and corporate compliance.',
    context: [
      'Turbat is the main city of Kech district in southern Balochistan, with a date-growing and agricultural economy, trade towards the Iranian border, and a university that serves the Makran region.',
      'Traders and suppliers in the region deal with income tax, withholding, import documentation and BRA services tax - areas where practical training is hard to find locally.',
    ],
    audience:
      'Turbat learners include university students and graduates, accountants in trading businesses, and government-contract suppliers.',
    access:
      'PTCA has no campus in Turbat. Students take live online classes or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Traders, contractors and consultancies in the Makran region need people with practical filing and compliance skills.',
    faqs: [
      {
        q: 'Is PTCA open to university students in Turbat?',
        a: 'Yes. The Foundation in Tax & Corporate Course is an introductory programme open to students and graduates.',
      },
      {
        q: 'Do I need to visit Karachi to complete a course?',
        a: 'No. Courses can be completed online; in-person sessions are optional under a hybrid plan.',
      },
      {
        q: 'Is there a PTCA office in Turbat?',
        a: "No. PTCA's only campus is in Karachi; learners here study online or hybrid.",
      },
    ],
    nearby: ['gwadar', 'quetta', 'hub', 'karachi'],
  },
  {
    slug: 'khuzdar',
    description:
      'Learn income tax, sales tax and FBR IRIS filing from Khuzdar with PTCA. Practical online and hybrid courses for students and professionals.',
    lead:
      'Learners in Khuzdar can join Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes for practical skills in income tax, sales tax and corporate law.',
    context: [
      'Khuzdar is a central Balochistan city on the Karachi-Quetta highway, with an engineering university, mining and quarrying activity, and trade and transport serving the surrounding districts.',
      'Mining, transport and construction businesses in the region face withholding, sales tax and BRA services tax obligations, often without local access to tax training.',
    ],
    audience:
      'Khuzdar learners include engineering and commerce graduates, accountants in mining and transport businesses, and contractors.',
    access:
      'PTCA has no campus in Khuzdar. Students join live online classes or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Mining, transport and construction businesses, and consultancies in Quetta and Karachi, need people with practical tax skills.',
    faqs: [
      {
        q: 'Can engineering graduates in Khuzdar take a tax course?',
        a: 'Yes. No commerce background is required for the Foundation in Tax & Corporate Course.',
      },
      {
        q: 'Are withholding rules for mining and transport covered?',
        a: 'Withholding taxes, including withholding agents and statements, are covered in the Advanced Taxation & Litigation Course; sector-specific rates should be checked against the current Finance Act.',
      },
      {
        q: 'Does PTCA have a campus in Khuzdar?',
        a: "No. PTCA's only campus is in Karachi; learners here study online or hybrid.",
      },
    ],
    nearby: ['quetta', 'hub', 'karachi', 'turbat'],
  },

  // ----------------------------------------------------- Gilgit-Baltistan
  {
    slug: 'gilgit',
    description:
      'Tax and corporate courses for learners in Gilgit: income tax, sales tax, FBR IRIS and SECP filings. Study online or hybrid with PTCA. Enquire now.',
    lead:
      'Learners in Gilgit can join Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes. PTCA teaches the federal tax and corporate framework used across Pakistan, with practical work on FBR IRIS.',
    context: [
      'Gilgit is the capital of Gilgit-Baltistan and its main commercial centre on the Karakoram Highway, with tourism, hospitality, trade with China through the Khunjerab Pass, and a growing services sector.',
      'Tax arrangements in Gilgit-Baltistan differ from the rest of Pakistan in several respects. That makes federal tax knowledge especially useful for anyone dealing with suppliers, buyers or employers elsewhere in the country.',
    ],
    audience:
      'Gilgit learners include graduates, staff of hospitality and trading businesses, and professionals working with companies in other provinces.',
    access:
      'PTCA has no campus in Gilgit. Students take live online classes, or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Trained learners can support local businesses that trade with the rest of Pakistan, or work remotely with firms in other cities.',
    faqs: [
      {
        q: 'Do federal tax rules apply in Gilgit-Baltistan?',
        a: 'Not always in the same way: some federal levies apply differently or not at all in GB. PTCA teaches the federal framework, and learners should confirm local applicability for each case.',
      },
      {
        q: 'Can I take PTCA courses from Gilgit during winter?',
        a: 'Yes. Live online classes need only a laptop and a reliable connection, wherever you are.',
      },
      {
        q: 'Does PTCA have a campus in Gilgit?',
        a: "No. PTCA's only campus is in Karachi; learners here study online or hybrid.",
      },
    ],
    nearby: ['skardu', 'abbottabad', 'islamabad', 'mingora'],
  },
  {
    slug: 'skardu',
    description:
      'Practical tax courses for learners in Skardu, Baltistan: income tax, sales tax and FBR IRIS. Join PTCA online or hybrid from anywhere in GB.',
    lead:
      'Learners in Skardu can study with Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes covering income tax, sales tax and corporate compliance under the federal framework.',
    context: [
      'Skardu is the main city of Baltistan and a base for tourism and mountaineering expeditions, with hotels, tour operators, transport and trading businesses that grow every season.',
      'Many of these businesses deal with suppliers, banks and clients in other provinces, so understanding federal tax and withholding rules is useful even where local arrangements differ.',
    ],
    audience:
      'Skardu learners include staff of hotels and tour companies, graduates, and business owners dealing with partners across Pakistan.',
    access:
      'PTCA has no campus in Skardu. Students join live online classes or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Tourism and trading businesses in Baltistan, and remote roles with firms in other cities, are possible routes for trained learners.',
    faqs: [
      {
        q: 'Is federal tax training useful for a tour operator in Skardu?',
        a: 'Yes, especially when dealing with clients, banks and suppliers elsewhere in Pakistan. Local applicability of specific taxes in GB should be confirmed case by case.',
      },
      {
        q: 'Can I study online from Skardu?',
        a: 'Yes. A laptop and a stable connection are enough to attend live classes.',
      },
      {
        q: 'Does PTCA have a campus in Skardu?',
        a: "No. PTCA's only campus is in Karachi; learners here study online or hybrid.",
      },
    ],
    nearby: ['gilgit', 'islamabad', 'abbottabad', 'rawalpindi'],
  },

  // -------------------------------------------------- Azad Jammu & Kashmir
  {
    slug: 'muzaffarabad',
    description:
      'Tax and corporate courses for learners in Muzaffarabad, AJK: federal income tax, sales tax and FBR IRIS. Study online or hybrid with PTCA.',
    lead:
      'Learners in Muzaffarabad can join Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes. PTCA teaches the federal tax and corporate framework used across Pakistan, with practical FBR IRIS work.',
    context: [
      'Muzaffarabad is the capital of Azad Jammu & Kashmir, with government offices, a university, trade and a services economy serving the surrounding districts.',
      'AJK has its own tax administration, separate from the FBR. Federal tax knowledge is still directly useful for people who work with Pakistani businesses, file in Pakistan, or plan careers in other cities.',
    ],
    audience:
      'Muzaffarabad learners include graduates, accountants in trading and construction businesses, and professionals working with firms in Islamabad and Rawalpindi.',
    access:
      'PTCA has no campus in Muzaffarabad. Students take live online classes or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Trained learners can work with businesses that deal with the rest of Pakistan, or with consultancies in Islamabad and Rawalpindi.',
    faqs: [
      {
        q: 'Does FBR law apply in AJK?',
        a: 'AJK has its own tax administration, so local rules should be confirmed for AJK-based matters. PTCA teaches the federal framework, which applies to Pakistani businesses and filings and is a common reference point.',
      },
      {
        q: 'Can I work with Islamabad firms after a PTCA course?',
        a: 'Many learners aim for roles in Islamabad and Rawalpindi. PTCA builds practical skills, but no course can guarantee a job.',
      },
      {
        q: 'Does PTCA have a campus in Muzaffarabad?',
        a: "No. PTCA's only campus is in Karachi; learners here study online or hybrid.",
      },
    ],
    nearby: ['mirpur', 'islamabad', 'abbottabad', 'rawalpindi'],
  },
  {
    slug: 'mirpur',
    description:
      'Learn federal income tax, sales tax and FBR IRIS from Mirpur, AJK with PTCA. Online and hybrid courses for learners and overseas-linked families.',
    lead:
      'Learners in Mirpur, Azad Jammu & Kashmir, can join Prime Tax & Corporate Academy (PTCA) through live online or hybrid classes covering federal income tax, sales tax and corporate compliance.',
    context: [
      'Mirpur, near the Mangla Dam, has one of the largest overseas communities of any city in the region, especially in the United Kingdom. Remittances drive property, construction and family businesses.',
      'AJK has its own tax administration, but many Mirpur families also hold property, bank accounts or businesses in Pakistan, where federal rules on income, assets and withholding apply.',
    ],
    audience:
      'Mirpur learners include graduates, accountants in construction and property businesses, and family members managing overseas-linked finances.',
    access:
      'PTCA has no campus in Mirpur. Students join live online classes or a hybrid plan with in-person sessions in Karachi.',
    careers:
      'Property, construction and trading businesses, and consultancies in Pakistan, offer routes for trained learners.',
    faqs: [
      {
        q: 'Will PTCA courses help families with property in Pakistan?',
        a: 'PTCA courses teach federal income tax and withholding rules that apply to Pakistani assets and income. Each family\'s position depends on residency and the current Finance Act, so confirm the specifics case by case.',
      },
      {
        q: 'Does FBR law apply to businesses in Mirpur itself?',
        a: 'AJK has its own tax administration, so AJK-based matters should be confirmed locally. Federal law applies to income, assets and businesses in Pakistan.',
      },
      {
        q: 'Is there a PTCA campus in Mirpur?',
        a: "No. PTCA's only campus is in Karachi; learners here study online or hybrid.",
      },
    ],
    nearby: ['muzaffarabad', 'gujrat', 'rawalpindi', 'islamabad'],
  },
];
