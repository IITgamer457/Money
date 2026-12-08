import heroFamilyImg from '../assets/images/hero_family_protection_1796708363728.jpg';
import planHealthImg from '../assets/images/plan_health_hospital_1796708364534.jpg';
import planTermImg from '../assets/images/plan_term_legacy_1796708364807.jpg';
import planEvMotorImg from '../assets/images/plan_ev_motor_1796708365405.jpg';
import planCyberImg from '../assets/images/plan_cyber_shield_1796708364908.jpg';

export type Language = 'en' | 'hi';

export type PlanCategory = 'all' | 'health' | 'term' | 'ev_motor' | 'cyber';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface TrendingPlan {
  id: string;
  category: Exclude<PlanCategory, 'all'>;
  numberIndex: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  metaLine: LocalizedText;
  startingPrice: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  summary: LocalizedText;
  highlights: { en: string[]; hi: string[] };
  topPlans: {
    name: string;
    insurer: string;
    standout: LocalizedText;
    officialUrl: string;
  }[];
  calculatorDefaultCoverLakhs: number;
}

export interface InsurerCsrRow {
  insurer: string;
  type: 'life' | 'general';
  csrPercent: string;
  claimTurnaround: LocalizedText;
  flagshipPlan: string;
  statusLabel: LocalizedText;
  officialUrl: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: LocalizedText;
  city: string;
  claimType: LocalizedText;
  settledAmount: string;
  settlementTime: LocalizedText;
  quote: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
  referenceLabel: string;
  referenceUrl: string;
}

export const OFFICIAL_LINKS = {
  irdai: 'https://irdai.gov.in/',
  giCouncil: 'https://www.gicouncil.in/',
  hdfcErgo: 'https://www.hdfcergo.com/',
  nivaBupa: 'https://www.nivabupa.com/',
  axisMaxLife: 'https://www.axismaxlife.com/',
  hdfcLife: 'https://www.hdfclife.com/',
  iciciPruLife: 'https://www.iciciprulife.com/',
  licIndia: 'https://licindia.in/',
  goDigit: 'https://www.godigit.com/',
  careHealth: 'https://www.careinsurance.com/',
  adityaBirla: 'https://www.adityabirlacapital.com/healthinsurance/',
  bajajAllianz: 'https://www.bajajallianz.com/',
  ombudsman: 'https://www.cioins.co.in/',
} as const;

export const HERO_IMAGE = heroFamilyImg;

export const TRENDING_PLANS: TrendingPlan[] = [
  {
    id: 'health-cashless-everywhere',
    category: 'health',
    numberIndex: '01',
    title: {
      en: 'Health Insurance — Cashless Everywhere',
      hi: 'हेल्थ इंश्योरेंस — कैशलेस एवरीवेयर',
    },
    subtitle: {
      en: 'Zero-deduction hospitalisation with 1-hour IRDAI cashless pre-authorisation',
      hi: '1 घंटे में कैशलेस अप्रूवल और ज़ीरो-डिडक्शन अस्पताल कवरेज',
    },
    metaLine: {
      en: 'Health · IRDAI 2026 Mandate · 12–15% Medical Inflation Shield',
      hi: 'हेल्थ · IRDAI 2026 नियम · 12–15% मेडिकल महंगाई सुरक्षा',
    },
    startingPrice: {
      en: 'From ₹520 / mo',
      hi: 'शुरुआत ₹520 / माह',
    },
    image: planHealthImg,
    imageAlt: {
      en: 'Modern sunlit multi-specialty hospital atrium representing cashless health insurance access across India',
      hi: 'पूरे भारत में कैशलेस स्वास्थ्य बीमा सुविधा दर्शाता आधुनिक मल्टी-स्पेशलिटी अस्पताल का एट्रियम',
    },
    summary: {
      en: 'With medical inflation averaging 12–15% annually in India, 2026 buyers prefer policies with 2x Day-One cover, non-payable consumables coverage, and Cashless Everywhere access at any 15+ bed hospital.',
      hi: 'भारत में 12–15% सालाना मेडिकल महंगाई के बीच 2026 में ऐसे प्लान ट्रेंड में हैं जो पहले दिन से 2x कवर, कंज़्यूमेबल्स कवरेज और देश के किसी भी 15+ बेड अस्पताल में कैशलेस इलाज देते हैं।',
    },
    highlights: {
      en: [
        '1-hour cashless pre-authorization & 3-hour discharge approval under IRDAI 2026 norms',
        '100% uncapped restoration + Lock-the-Clock entry-age premium freeze until first claim',
        'Covers surgical consumables (gloves, PPE, implants) & modern robotic procedures',
      ],
      hi: [
        'IRDAI 2026 नियमों के तहत 1 घंटे में कैशलेस प्री-अप्रूवल और 3 घंटे में डिस्चार्ज मंज़ूरी',
        '100% अनलिमिटेड रीस्टोरेशन और पहले क्लेम तक प्रवेश-आयु प्रीमियम लॉक सुविधा',
        'सर्जिकल कंज़्यूमेबल्स (दस्ताने, पीपीई, किट) और आधुनिक रोबोटिक सर्जरी का पूरा खर्च कवर',
      ],
    },
    topPlans: [
      {
        name: 'Optima Secure+',
        insurer: 'HDFC ERGO',
        standout: {
          en: '2x Cover from Day 1 + Consumables',
          hi: 'पहले दिन से 2x कवर + कंज़्यूमेबल्स',
        },
        officialUrl: OFFICIAL_LINKS.hdfcErgo,
      },
      {
        name: 'ReAssure 2.0 Platinum+',
        insurer: 'Niva Bupa',
        standout: {
          en: '5x Booster+ & Lock the Clock',
          hi: '5x बूस्टर+ और प्रीमियम लॉक फीचर',
        },
        officialUrl: OFFICIAL_LINKS.nivaBupa,
      },
      {
        name: 'Activ One MAX',
        insurer: 'Aditya Birla Health',
        standout: {
          en: 'Up to 100% HealthReturns Rewards',
          hi: '100% तक हेल्थ-रिटर्न्स रिवॉर्ड',
        },
        officialUrl: OFFICIAL_LINKS.adityaBirla,
      },
    ],
    calculatorDefaultCoverLakhs: 15,
  },
  {
    id: 'term-life-high-cover',
    category: 'term',
    numberIndex: '02',
    title: {
      en: 'Term Life Insurance — ₹1 Cr+ Protection',
      hi: 'टर्म लाइफ इंश्योरेंस — ₹1 करोड़+ सुरक्षा',
    },
    subtitle: {
      en: 'High-sum-assured income replacement with 99.3%–99.8% settlement ratios',
      hi: '99.3%–99.8% क्लेम सेटलमेंट रेशियो के साथ परिवार की आय सुरक्षा',
    },
    metaLine: {
      en: 'Term Life · Section 80C Tax Benefits · Whole-Life & Special Exit Options',
      hi: 'टर्म लाइफ · सेक्शन 80C टैक्स लाभ · होल-लाइफ और स्पेशल एग्ज़िट विकल्प',
    },
    startingPrice: {
      en: 'From ₹610 / mo',
      hi: 'शुरुआत ₹610 / माह',
    },
    image: planTermImg,
    imageAlt: {
      en: 'Indian couple reviewing long-term family financial protection plans at an oak table',
      hi: 'लंबे समय की वित्तीय सुरक्षा योजना की समीक्षा करते हुए भारतीय दंपत्ति',
    },
    summary: {
      en: 'Young professionals in 2026 are locking in ₹1 Crore to ₹3 Crore term plans early, pairing base life cover with Critical Illness, Accidental Disability income payouts, and Special Exit full-premium refunds.',
      hi: '2026 में युवा प्रोफेशनल्स कम उम्र में ₹1 करोड़ से ₹3 करोड़ तक का टर्म कवर ले रहे हैं, जिसमें गंभीर बीमारी राइडर, विकलांगता आय और स्पेशल एग्ज़िट प्रीमियम रिफंड शामिल है।',
    },
    highlights: {
      en: [
        '₹1 Crore cover starting ~₹610–₹900/mo for a healthy 30-year-old non-smoker',
        'Special Exit Value lets you surrender at age 60–65 and receive 100% base premiums back',
        'Critical Illness (64 conditions) + Waiver of Premium riders included optionally',
      ],
      hi: [
        '30 वर्षीय स्वस्थ नॉन-स्मोकर के लिए ₹1 करोड़ कवर लगभग ₹610–₹900/माह से शुरू',
        'स्पेशल एग्ज़िट वैल्यू के तहत 60–65 की उम्र में 100% बेस प्रीमियम वापस पाने का विकल्प',
        '64 गंभीर बीमारियों का कवर और एक्सीडेंटल डिसेबिलिटी प्रीमियम वेवर राइडर',
      ],
    },
    topPlans: [
      {
        name: 'Smart Term Plan Plus',
        insurer: 'Axis Max Life',
        standout: {
          en: '99.65% CSR · Maternity & Health Riders',
          hi: '99.65% CSR · हेल्थ व स्पेशल एग्ज़िट',
        },
        officialUrl: OFFICIAL_LINKS.axisMaxLife,
      },
      {
        name: 'Click 2 Protect Supreme',
        insurer: 'HDFC Life',
        standout: {
          en: 'Instant 1-Day Claim Advance Option',
          hi: 'त्वरित क्लेम एडवांस व लाइफ स्टेज अपग्रेड',
        },
        officialUrl: OFFICIAL_LINKS.hdfcLife,
      },
      {
        name: 'iProtect Smart',
        insurer: 'ICICI Prudential',
        standout: {
          en: '99.3%+ CSR · Terminal Illness Payout',
          hi: '99.3%+ CSR · टर्मिनल इलनेस पेआउट',
        },
        officialUrl: OFFICIAL_LINKS.iciciPruLife,
      },
    ],
    calculatorDefaultCoverLakhs: 100,
  },
  {
    id: 'ev-smart-motor',
    category: 'ev_motor',
    numberIndex: '03',
    title: {
      en: 'EV & Smart Motor — Battery & RTI Shield',
      hi: 'EV और स्मार्ट मोटर — बैटरी व RTI कवरेज',
    },
    subtitle: {
      en: 'Dedicated battery pack, wallbox charger, and Pay-How-You-Drive telematics cover',
      hi: 'इलेक्ट्रिक वाहन बैटरी, होम चार्जर और टेलीमैटिक्स आधारित कम प्रीमियम प्लान',
    },
    metaLine: {
      en: 'Motor & EV · Zero Depreciation · Return to Invoice (RTI)',
      hi: 'मोटर व EV · ज़ीरो डेप्रिसिएशन · रिटर्न टू इनवॉइस (RTI)',
    },
    startingPrice: {
      en: 'From ₹2,094 / yr',
      hi: 'शुरुआत ₹2,094 / वर्ष',
    },
    image: planEvMotorImg,
    imageAlt: {
      en: 'Sleek electric SUV plugged into a modern home wallbox charger at twilight',
      hi: 'आधुनिक होम चार्जर से जुड़ी हुई प्रीमियम इलेक्ट्रिक एसयूवी कार',
    },
    summary: {
      en: 'Standard motor policies often exclude battery thermal surges or home charging cables. 2026 EV Shield plans protect up to 40–50% of vehicle cost tied to the lithium-ion pack, alongside Return-to-Invoice protection.',
      hi: 'सामान्य मोटर पॉलिसी अक्सर ईवी बैटरी और होम चार्जर नुकसान कवर नहीं करतीं। 2026 की EV शील्ड पॉलिसी बैटरी पैक, शॉर्ट-सर्किट और रिटर्न-टू-इनवॉइस की पूरी सुरक्षा देती है।',
    },
    highlights: {
      en: [
        'Covers lithium-ion battery pack against water ingress, thermal surge & charging mishaps',
        'Return to Invoice (RTI) pays full on-road price including registration on total loss or theft',
        'Pay-How-You-Drive telematics slashes renewal Own-Damage premiums by up to 25%',
      ],
      hi: [
        'जलभराव, थर्मल सर्ज और चार्जिंग शॉर्ट-सर्किट से EV बैटरी पैक की 100% सुरक्षा',
        'टोटल लॉस या चोरी होने पर Return to Invoice (RTI) से ऑन-रोड पूरी कीमत वापस',
        'Pay-How-You-Drive टेलीमैटिक्स से रिन्यूअल प्रीमियम में 25% तक की बचत',
      ],
    },
    topPlans: [
      {
        name: 'EV Shield Comprehensive',
        insurer: 'Go Digit',
        standout: {
          en: '99.0% CSR · Zero-Dep & Wallbox Cover',
          hi: '99.0% CSR · ज़ीरो-डेप और वॉल-चार्जर कवर',
        },
        officialUrl: OFFICIAL_LINKS.goDigit,
      },
      {
        name: 'Optima Motor Pay-As-You-Drive',
        insurer: 'HDFC ERGO',
        standout: {
          en: 'Usage-Based OD Premium Discounts',
          hi: 'ड्राइविंग के अनुसार प्रीमियम डिस्काउंट',
        },
        officialUrl: OFFICIAL_LINKS.hdfcErgo,
      },
    ],
    calculatorDefaultCoverLakhs: 12,
  },
  {
    id: 'personal-cyber-upi-shield',
    category: 'cyber',
    numberIndex: '04',
    title: {
      en: 'Personal Cyber & UPI Fraud Insurance',
      hi: 'पर्सनल साइबर व UPI फ्रॉड इंश्योरेंस',
    },
    subtitle: {
      en: 'Rapid financial reimbursement for phishing, SIM-swap, and AI deepfake scams',
      hi: 'UPI फिशिंग, सिम-स्वैप और AI डीपफेक धोखाधड़ी से तुरंत वित्तीय सुरक्षा',
    },
    metaLine: {
      en: 'Cyber Cover · UPI & Banking Fraud · Digital Identity Restoration',
      hi: 'साइबर कवर · UPI और बैंकिंग फ्रॉड · डिजिटल पहचान सुरक्षा',
    },
    startingPrice: {
      en: 'From ₹149 / mo',
      hi: 'शुरुआत ₹149 / माह',
    },
    image: planCyberImg,
    imageAlt: {
      en: 'Smartphone displaying biometric payment security on a clean stone desk beside an ultrabook',
      hi: 'सुरक्षित डिजिटल पेमेंट और बायोमेट्रिक सुरक्षा दर्शाता स्मार्टफोन और लैपटॉप',
    },
    summary: {
      en: 'With rising UPI phishing links, unauthorized card drains, and AI voice-cloning scams, Personal Cyber Insurance has become one of India’s fastest-growing 2026 retail protection covers.',
      hi: 'बढ़ते UPI फिशिंग लिंक, अनधिकृत कार्ड ट्रांज़ैक्शन और AI वॉयस स्कैम्स के बीच 2026 में पर्सनल साइबर इंश्योरेंस भारत का सबसे तेज़ी से बढ़ता रिटेल सुरक्षा कवर बन गया है।',
    },
    highlights: {
      en: [
        'Reimburses unauthorized UPI, net-banking, and credit/debit card losses up to ₹25 Lakh',
        'Covers legal fees, cyber-extortion consultation, and IT forensics for compromised devices',
        '24×7 Cyber Incident Helpline for rapid FIR documentation and bank chargeback filing',
      ],
      hi: [
        '₹25 लाख तक के अनधिकृत UPI, नेट-बैंकिंग और कार्ड फ्रॉड नुकसान की भरपाई',
        'कानूनी खर्च, साइबर ब्लैकमेल सहायता और डिवाइस डेटा रिकवरी का खर्च शामिल',
        'तेज़ FIR और बैंक चार्जबैक फाइलिंग के लिए 24×7 साइबर इमरजेंसी हेल्पलाइन',
      ],
    },
    topPlans: [
      {
        name: 'Cyber Sachet Individual',
        insurer: 'HDFC ERGO',
        standout: {
          en: 'UPI & E-Wallet Fraud Protection',
          hi: 'UPI व ई-वॉलेट फ्रॉड की त्वरित भरपाई',
        },
        officialUrl: OFFICIAL_LINKS.hdfcErgo,
      },
      {
        name: 'Individual Cyber Safe',
        insurer: 'Bajaj Allianz',
        standout: {
          en: 'Identity Theft + Legal Defence',
          hi: 'पहचान चोरी + कानूनी बचाव खर्च कवर',
        },
        officialUrl: OFFICIAL_LINKS.bajajAllianz,
      },
    ],
    calculatorDefaultCoverLakhs: 5,
  },
];

export const INSURER_CSR_DATA: InsurerCsrRow[] = [
  {
    insurer: 'Axis Max Life Insurance',
    type: 'life',
    csrPercent: '99.65%',
    claimTurnaround: { en: '1–2 Days (InstaClaim)', hi: '1–2 दिन (इंस्टा-क्लेम)' },
    flagshipPlan: 'Smart Term Plan Plus',
    statusLabel: { en: 'Top Tier Verified', hi: 'शीर्ष श्रेणी सत्यापित' },
    officialUrl: OFFICIAL_LINKS.axisMaxLife,
  },
  {
    insurer: 'HDFC Life Insurance',
    type: 'life',
    csrPercent: '99.50%',
    claimTurnaround: { en: '24 Hours (1-Day Claim)', hi: '24 घंटे (1-डे क्लेम)' },
    flagshipPlan: 'Click 2 Protect Supreme',
    statusLabel: { en: 'Top Tier Verified', hi: 'शीर्ष श्रेणी सत्यापित' },
    officialUrl: OFFICIAL_LINKS.hdfcLife,
  },
  {
    insurer: 'ICICI Prudential Life',
    type: 'life',
    csrPercent: '99.32%',
    claimTurnaround: { en: '1.3 Days Avg Settlement', hi: '1.3 दिन औसत निपटान' },
    flagshipPlan: 'iProtect Smart',
    statusLabel: { en: 'High Solvency (191%+)', hi: 'उच्च सॉल्वेंसी (191%+)' },
    officialUrl: OFFICIAL_LINKS.iciciPruLife,
  },
  {
    insurer: 'LIC of India',
    type: 'life',
    csrPercent: '99.30%',
    claimTurnaround: { en: '4–7 Working Days', hi: '4–7 कार्य दिवस' },
    flagshipPlan: 'LIC New Tech Term',
    statusLabel: { en: 'Sovereign Backed', hi: 'सरकारी गारंटी समर्थित' },
    officialUrl: OFFICIAL_LINKS.licIndia,
  },
  {
    insurer: 'Go Digit General Insurance',
    type: 'general',
    csrPercent: '99.00%',
    claimTurnaround: { en: '45 Min Cashless Pre-Auth', hi: '45 मिनट कैशलेस अप्रूवल' },
    flagshipPlan: 'EV Shield & Digit Health',
    statusLabel: { en: 'Fastest Digital CSR', hi: 'सबसे तेज़ डिजिटल CSR' },
    officialUrl: OFFICIAL_LINKS.goDigit,
  },
  {
    insurer: 'HDFC ERGO General Insurance',
    type: 'general',
    csrPercent: '97.70%',
    claimTurnaround: { en: '< 1 Hour Cashless Approval', hi: '< 1 घंटा कैशलेस अप्रूवल' },
    flagshipPlan: 'Optima Secure+ / Cyber Sachet',
    statusLabel: { en: '14,000+ Network Hospitals', hi: '14,000+ नेटवर्क अस्पताल' },
    officialUrl: OFFICIAL_LINKS.hdfcErgo,
  },
  {
    insurer: 'Aditya Birla Health Insurance',
    type: 'general',
    csrPercent: '96.20%',
    claimTurnaround: { en: '1 Hour IRDAI Compliant', hi: '1 घंटा IRDAI मानक' },
    flagshipPlan: 'Activ One MAX',
    statusLabel: { en: 'Wellness Rewards Leader', hi: 'वेलनेस रिवॉर्ड्स लीडर' },
    officialUrl: OFFICIAL_LINKS.adityaBirla,
  },
  {
    insurer: 'Care Health Insurance',
    type: 'general',
    csrPercent: '95.40%',
    claimTurnaround: { en: '1–2 Hours Cashless Desk', hi: '1–2 घंटे कैशलेस डेस्क' },
    flagshipPlan: 'Care Supreme',
    statusLabel: { en: 'Unlimited Auto-Recharge', hi: 'अनलिमिटेड ऑटो-रीचार्ज' },
    officialUrl: OFFICIAL_LINKS.careHealth,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rohan Deshmukh',
    role: { en: 'Principal Cloud Architect, FinStack', hi: 'प्रिंसिपल क्लाउड आर्किटेक्ट, फिनस्टैक' },
    city: 'Pune',
    claimType: { en: 'Cashless Everywhere Health Claim', hi: 'कैशलेस एवरीवेयर हेल्थ क्लेम' },
    settledAmount: '₹6,84,000',
    settlementTime: { en: 'Approved in 52 mins', hi: '52 मिनट में अप्रूव्ड' },
    quote: {
      en: 'Before switching to a zero-consumables plan, our previous insurer deducted ₹68,000 on surgical kits. In February 2026 at Sahyadri Hospital, the entire ₹6.84L bill including consumables settled cashless before discharge.',
      hi: 'पहले हमारी पुरानी पॉलिसी ने सर्जिकल किट के ₹68,000 काट लिए थे। 2026 में सह्याद्री अस्पताल में नए प्लान से पूरा ₹6.84 लाख का बिल बिना किसी कटौती के कैशलेस सेटल हुआ।',
    },
  },
  {
    id: 't2',
    name: 'Ananya Chatterjee',
    role: { en: 'Founder, CraftLoom Exports', hi: 'संस्थापक, क्राफ्टलूम एक्सपोर्ट्स' },
    city: 'Bengaluru',
    claimType: { en: 'EV Battery & Charger Claim', hi: 'EV बैटरी और चार्जर क्लेम' },
    settledAmount: '₹3,92,000',
    settlementTime: { en: 'Settled in 4 days', hi: '4 दिनों में सेटल' },
    quote: {
      en: 'Monsoon waterlogging damaged our EV undercarriage battery connector. Because we added dedicated EV Battery Shield & Zero-Dep, Go Digit approved ₹3.92L directly at the authorized service center with zero out-of-pocket loss.',
      hi: 'मानसून जलभराव से हमारी EV का बैटरी कनेक्टर खराब हो गया था। EV बैटरी शील्ड और ज़ीरो-डेप के कारण ₹3.92 लाख का पूरा खर्च सीधे सर्विस सेंटर में कवर हो गया।',
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'How does IRDAI "Cashless Everywhere" work at non-network hospitals in 2026?',
      hi: '2026 में IRDAI "कैशलेस एवरीवेयर" नॉन-नेटवर्क अस्पतालों में कैसे काम करता है?',
    },
    answer: {
      en: 'Under General Insurance Council & IRDAI guidelines, you can avail cashless treatment at any registered hospital (typically 15+ beds) in India—even outside your insurer’s empaneled list—by informing the insurer 48 hours prior for planned admissions or within 48 hours of emergency admission. Pre-authorization decisions are mandated within 1 hour.',
      hi: 'जनरल इंश्योरेंस काउंसिल और IRDAI नियमों के अनुसार, आप भारत के किसी भी पंजीकृत अस्पताल (कम से कम 15 बेड वाले) में कैशलेस इलाज करा सकते हैं—भले ही वह नेटवर्क लिस्ट में न हो। प्लान्ड भर्ती से 48 घंटे पहले या इमरजेंसी में भर्ती के 48 घंटे के भीतर सूचित करना होता है।',
    },
    referenceLabel: 'GI Council Official Guidelines',
    referenceUrl: OFFICIAL_LINKS.giCouncil,
  },
  {
    id: 'faq-2',
    question: {
      en: 'What is the ideal Term Life cover amount in 2026 and how much does ₹1 Crore cost?',
      hi: '2026 में सही टर्म लाइफ कवर कितना होना चाहिए और ₹1 करोड़ का प्रीमियम कितना आता है?',
    },
    answer: {
      en: 'Financial advisors recommend 15x–20x of your annual income plus active liabilities (home/education loans). For a healthy 30-year-old non-smoker opting for cover until age 60, a ₹1 Crore pure term plan typically starts between ₹610 and ₹900 per month.',
      hi: 'वित्तीय सलाहकार सालाना आय का 15 से 20 गुना कवर लेने की सलाह देते हैं। 30 वर्षीय स्वस्थ नॉन-स्मोकर के लिए 60 वर्ष तक का ₹1 करोड़ का प्योर टर्म प्लान लगभग ₹610 से ₹900 प्रति माह से शुरू होता है।',
    },
    referenceLabel: 'IRDAI Consumer Portal',
    referenceUrl: OFFICIAL_LINKS.irdai,
  },
  {
    id: 'faq-3',
    question: {
      en: 'Does standard comprehensive car insurance cover Electric Vehicle (EV) battery damage?',
      hi: 'क्या सामान्य कॉम्प्रिहेंसिव कार बीमा इलेक्ट्रिक वाहन (EV) की बैटरी को कवर करता है?',
    },
    answer: {
      en: 'Not completely. Standard motor policies often exclude consequential battery damage from water ingress, voltage surges while home charging, or thermal runaway. Always choose an EV-specific Battery Protect + Wallbox Charger + Return to Invoice (RTI) add-on, as the battery accounts for ~45% of an EV’s value.',
      hi: 'पूरी तरह नहीं। सामान्य मोटर बीमा अक्सर जलभराव, होम चार्जिंग वोल्टेज सर्ज या थर्मल नुकसान से बैटरी खराब होने को बाहर रखता है। चूंकि बैटरी EV की कीमत का ~45% होती है, इसलिए EV बैटरी प्रोटेक्ट व RTI राइडर ज़रूर चुनें।',
    },
    referenceLabel: 'Verify EV Policy Terms',
    referenceUrl: OFFICIAL_LINKS.goDigit,
  },
  {
    id: 'faq-4',
    question: {
      en: 'Are UPI phishing scams and unauthorized digital transfers covered under Personal Cyber Insurance?',
      hi: 'क्या UPI फिशिंग स्कैम और अनधिकृत ऑनलाइन ट्रांज़ैक्शन पर्सनल साइबर इंश्योरेंस में कवर होते हैं?',
    },
    answer: {
      en: 'Yes. Modern 2026 retail cyber policies reimburse unauthorized fund transfers arising from phishing, SIM-swap attacks, malware, and compromised cards—provided you report the incident to Cyber Crime (1930) / bank within the policy window (typically 24–72 hours).',
      hi: 'हाँ। 2026 की रिटेल साइबर पॉलिसियां फिशिंग, सिम-स्वैप, मालवेयर और कार्ड हैकिंग से हुए अनधिकृत नुकसान की भरपाई करती हैं, बशर्ते आप 24–72 घंटे के भीतर साइबर हेल्पलाइन (1930) और बैंक को सूचित करें।',
    },
    referenceLabel: 'HDFC ERGO Cyber Sachet',
    referenceUrl: OFFICIAL_LINKS.hdfcErgo,
  },
];

export const UI_COPY = {
  nav: {
    plans: { en: 'Trending Plans', hi: 'ट्रेंडिंग प्लान्स' },
    calculator: { en: 'Calculator', hi: 'कैलकुलेटर' },
    claims: { en: 'Claim Ratios', hi: 'क्लेम रेशियो' },
    adSupport: { en: 'Ad Network', hi: 'एड नेटवर्क' },
    faq: { en: 'FAQ', hi: 'सवाल-जवाब' },
    cta: { en: 'Get Free Quote', hi: 'मुफ्त कोट पाएं' },
  },
  hero: {
    meta: {
      en: 'IRDAI 2026 Guidelines · Cashless Everywhere · Independent Advisory',
      hi: 'IRDAI 2026 दिशानिर्देश · कैशलेस एवरीवेयर · निष्पक्ष सलाह',
    },
    headline: {
      en: '2026 Insurance Built for Real Claims, Not Fine Print',
      hi: '2026 का स्मार्ट इंश्योरेंस: छिपी शर्तें नहीं, तेज़ और पक्का क्लेम',
    },
    subhead: {
      en: 'Compare India’s highest-rated Health, ₹1 Cr+ Term Life, EV Battery, and UPI Cyber Shield policies using verified IRDAI claim ratios and instant premium estimates.',
      hi: 'सत्यापित IRDAI क्लेम सेटलमेंट रेशियो और लाइव प्रीमियम कैलकुलेटर के साथ भारत के सर्वश्रेष्ठ हेल्थ, ₹1 करोड़+ टर्म लाइफ, EV बैटरी और UPI साइबर प्लान की तुलना करें।',
    },
    primaryCta: {
      en: 'Compare 2026 Plans',
      hi: '2026 प्लान्स की तुलना करें',
    },
    secondaryCta: {
      en: 'Calculate Premium',
      hi: 'प्रीमियम कैलकुलेट करें',
    },
    caption: {
      en: 'Family Protection · Up to ₹1 Cr Term & Cashless Anywhere Health Cover',
      hi: 'पारिवारिक सुरक्षा · ₹1 करोड़ टर्म कवर और कैशलेस एवरीवेयर हेल्थ प्लान',
    },
    kpis: [
      {
        value: '1 Hour',
        label: { en: 'Cashless Pre-Auth (IRDAI Mandate)', hi: 'कैशलेस प्री-अप्रूवल (IRDAI नियम)' },
      },
      {
        value: '99.65%',
        label: { en: 'Top Life Insurer Claim Ratio', hi: 'शीर्ष लाइफ इंश्योरर क्लेम रेशियो' },
      },
      {
        value: '14,000+',
        label: { en: 'Network & Any-Hospital Access', hi: 'नेटवर्क व ऑल-इंडिया अस्पताल' },
      },
      {
        value: '₹610/mo',
        label: { en: 'Starting ₹1 Crore Term Cover', hi: '₹1 करोड़ टर्म कवर की शुरुआत' },
      },
    ],
  },
} as const;
