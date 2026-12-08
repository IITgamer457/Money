import { ArrowRight } from 'lucide-react';
import { Language, PlanCategory } from '../data/insuranceData';

type CalcCategory = Exclude<PlanCategory, 'all'>;

interface PremiumCalculatorProps {
  lang: Language;
  category: CalcCategory;
  onCategoryChange: (cat: CalcCategory) => void;
  age: number;
  onAgeChange: (age: number) => void;
  coverLakhs: number;
  onCoverLakhsChange: (lakhs: number) => void;
  metroCity: boolean;
  onMetroCityChange: (metro: boolean) => void;
  addRider: boolean;
  onAddRiderChange: (rider: boolean) => void;
  onLockQuote: (estimatedMonthly: number) => void;
}

const COVER_OPTIONS: Record<CalcCategory, { value: number; label: string }[]> = {
  health: [
    { value: 5, label: '₹5 Lakh' },
    { value: 10, label: '₹10 Lakh' },
    { value: 15, label: '₹15 Lakh' },
    { value: 25, label: '₹25 Lakh' },
    { value: 50, label: '₹50 Lakh' },
  ],
  term: [
    { value: 50, label: '₹50 Lakh' },
    { value: 100, label: '₹1 Crore' },
    { value: 200, label: '₹2 Crore' },
    { value: 300, label: '₹3 Crore' },
  ],
  ev_motor: [
    { value: 6, label: '₹6L IDV' },
    { value: 12, label: '₹12L IDV' },
    { value: 18, label: '₹18L IDV' },
    { value: 28, label: '₹28L IDV' },
  ],
  cyber: [
    { value: 2, label: '₹2 Lakh' },
    { value: 5, label: '₹5 Lakh' },
    { value: 10, label: '₹10 Lakh' },
    { value: 25, label: '₹25 Lakh' },
  ],
};

export function PremiumCalculator({
  lang,
  category,
  onCategoryChange,
  age,
  onAgeChange,
  coverLakhs,
  onCoverLakhsChange,
  metroCity,
  onMetroCityChange,
  addRider,
  onAddRiderChange,
  onLockQuote,
}: PremiumCalculatorProps) {
  const categoryTabs: { key: CalcCategory; label: { en: string; hi: string } }[] = [
    { key: 'health', label: { en: 'Health Cover', hi: 'हेल्थ कवर' } },
    { key: 'term', label: { en: 'Term Life', hi: 'टर्म लाइफ' } },
    { key: 'ev_motor', label: { en: 'EV & Motor', hi: 'EV व मोटर' } },
    { key: 'cyber', label: { en: 'Cyber Shield', hi: 'साइबर शील्ड' } },
  ];

  // Realistic 2026 Indian actuarial estimate model
  const computeMonthlyPremium = (): number => {
    const ageFactor = Math.max(0.8, 1 + (age - 28) * 0.032);
    const zoneFactor = metroCity ? 1.12 : 1.0;

    if (category === 'health') {
      const base = 360 + coverLakhs * 24;
      const riderMult = addRider ? 1.16 : 1.0;
      return Math.round(base * ageFactor * zoneFactor * riderMult);
    }

    if (category === 'term') {
      const base = (coverLakhs / 100) * 610;
      const termAgeFactor = Math.max(0.78, 1 + (age - 30) * 0.045);
      const riderMult = addRider ? 1.28 : 1.0;
      return Math.round(base * termAgeFactor * riderMult);
    }

    if (category === 'ev_motor') {
      const annualBase = 3800 + coverLakhs * 620;
      const riderMult = addRider ? 1.22 : 1.0;
      return Math.round((annualBase * zoneFactor * riderMult) / 12);
    }

    // Cyber shield
    const annualCyber = 980 + coverLakhs * 175;
    const riderMult = addRider ? 1.35 : 1.0;
    return Math.round((annualCyber * riderMult) / 12);
  };

  const monthly = computeMonthlyPremium();
  const annual = Math.round(monthly * 12 * 0.94); // 6% annual pay discount
  const taxBenefitLabel =
    category === 'health'
      ? lang === 'hi'
        ? 'सेक्शन 80D के तहत ₹25,000–₹50,000 तक टैक्स छूट'
        : 'Tax deduction up to ₹25,000–₹50,000 u/s 80D'
      : category === 'term'
        ? lang === 'hi'
          ? 'सेक्शन 80C के तहत ₹1.5L तक टैक्स छूट (पुरानी कर व्यवस्था)'
          : 'Eligible u/s 80C up to ₹1.5L (Old Tax Regime)'
        : lang === 'hi'
          ? 'ज़ीरो पेपरवर्क · 2 मिनट में डिजिटल पॉलिसी जारी'
          : 'Zero Paperwork · Digital Policy Issued in 2 Mins';

  const riderLabels: Record<CalcCategory, { en: string; hi: string }> = {
    health: {
      en: 'Include Zero-Consumables + 2x Day-1 Cover',
      hi: 'ज़ीरो-कंज़्यूमेबल्स + पहले दिन से 2x कवर जोड़ें',
    },
    term: {
      en: 'Add 64 Critical Illness + Waiver of Premium Rider',
      hi: '64 गंभीर बीमारी + प्रीमियम वेवर राइडर जोड़ें',
    },
    ev_motor: {
      en: 'Add EV Battery Protect + Return to Invoice (RTI)',
      hi: 'EV बैटरी प्रोटेक्ट + रिटर्न टू इनवॉइस (RTI) जोड़ें',
    },
    cyber: {
      en: 'Extend to Family 4 Devices + UPI Deepfake Shield',
      hi: 'परिवार के 4 डिवाइस + UPI डीपफेक सुरक्षा जोड़ें',
    },
  };

  const formatCover = (lakhs: number) => {
    if (lakhs >= 100) {
      return `₹${lakhs / 100} Crore`;
    }
    return `₹${lakhs} Lakh`;
  };

  return (
    <section id="calculator" className="py-14 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium text-[#1E40AF]">
            {lang === 'hi'
              ? 'लाइव 2026 प्रीमियम एस्टिमेटर'
              : 'Interactive 2026 Premium Estimator'}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            {lang === 'hi'
              ? 'अपनी उम्र और कवर के अनुसार सटीक प्रीमियम जानें'
              : 'Estimate Your 2026 Monthly & Annual Premium in Seconds'}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Controls Panel */}
          <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <span className="block text-xs font-semibold text-slate-500 mb-2.5">
                {lang === 'hi' ? '1. बीमा श्रेणी चुनें' : '1. Select Insurance Category'}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {categoryTabs.map((tab) => {
                  const active = category === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => {
                        onCategoryChange(tab.key);
                        const defaultOpt = COVER_OPTIONS[tab.key][1]?.value ?? COVER_OPTIONS[tab.key][0].value;
                        onCoverLakhsChange(defaultOpt);
                      }}
                      className={`min-h-[44px] px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {tab.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="calc-age-slider"
                  className="text-xs font-semibold text-slate-500"
                >
                  {lang === 'hi' ? '2. आयु (प्रवेश वर्ष)' : '2. Primary Insured Age'}
                </label>
                <span className="font-mono-num text-sm font-bold text-slate-900">
                  {age} {lang === 'hi' ? 'वर्ष' : 'Years'}
                </span>
              </div>
              <input
                id="calc-age-slider"
                type="range"
                min={18}
                max={60}
                value={age}
                onChange={(e) => onAgeChange(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg accent-[#1E40AF] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono-num mt-1">
                <span>18 yrs</span>
                <span>35 yrs</span>
                <span>60 yrs</span>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-500 mb-2.5">
                {lang === 'hi'
                  ? '3. सम एश्योर्ड / कवर राशि'
                  : '3. Sum Assured / Coverage Limit'}
              </span>
              <div className="flex flex-wrap gap-2">
                {COVER_OPTIONS[category].map((opt) => {
                  const active = coverLakhs === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onCoverLakhsChange(opt.value)}
                      className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-mono-num font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <span className="block text-xs font-semibold text-slate-500 mb-2">
                  {lang === 'hi' ? 'शहर श्रेणी (ज़ोन)' : 'City Tier / Rating Zone'}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onMetroCityChange(true)}
                    className={`flex-1 min-h-[42px] px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      metroCity
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {lang === 'hi' ? 'मेट्रो (Tier-1)' : 'Metro (Tier-1)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onMetroCityChange(false)}
                    className={`flex-1 min-h-[42px] px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      !metroCity
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {lang === 'hi' ? 'नॉन-मेट्रो' : 'Tier 2 / 3'}
                  </button>
                </div>
              </div>

              <div className="flex items-end">
                <label className="w-full min-h-[42px] flex items-center gap-3 px-3.5 py-2 rounded-lg border border-slate-200 bg-white cursor-pointer hover:border-slate-300 transition-colors">
                  <input
                    type="checkbox"
                    checked={addRider}
                    onChange={(e) => onAddRiderChange(e.target.checked)}
                    className="w-4 h-4 accent-[#1E40AF] rounded shrink-0"
                  />
                  <span className="text-xs font-medium text-slate-700 leading-snug">
                    {riderLabels[category][lang]}
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">
                {lang === 'hi'
                  ? `अनुमानित 2026 प्रीमियम · ${formatCover(coverLakhs)} कवर`
                  : `Estimated 2026 Premium · ${formatCover(coverLakhs)} Cover`}
              </p>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-mono-num text-4xl sm:text-5xl font-bold tracking-tight text-white">
                  ₹{monthly.toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-slate-300">
                  {lang === 'hi' ? '/ माह (अनुमानित)' : '/ month (est.)'}
                </span>
              </div>

              <div className="mt-6 space-y-3 pt-5 border-t border-slate-800 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-400">
                    {lang === 'hi' ? 'वार्षिक भुगतान (6% बचत)' : 'Annual Pay (6% Discount)'}
                  </span>
                  <span className="font-mono-num font-semibold text-white">
                    ₹{annual.toLocaleString('en-IN')} / yr
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-400">
                    {lang === 'hi' ? 'चुनी गई सुरक्षा राशि' : 'Selected Coverage'}
                  </span>
                  <span className="font-mono-num font-semibold text-white">
                    {formatCover(coverLakhs)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-400">
                    {lang === 'hi' ? 'राइडर स्थिति' : '2026 Top-Up Rider'}
                  </span>
                  <span className="font-semibold text-emerald-400">
                    {addRider
                      ? lang === 'hi'
                        ? 'शामिल है'
                        : 'Included'
                      : lang === 'hi'
                        ? 'बेस प्लान'
                        : 'Base Only'}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-xs text-slate-300 bg-slate-800/80 px-3.5 py-2.5 rounded-lg">
                {taxBenefitLabel}
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => onLockQuote(monthly)}
                className="w-full min-h-[48px] px-5 py-3 inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>
                  {lang === 'hi'
                    ? 'यह कोट लॉक करें और विशेषज्ञ से बात करें'
                    : 'Lock This Estimate & Get Exact Quotes'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-slate-400 text-center">
                {lang === 'hi'
                  ? 'अंतिम प्रीमियम अंडरराइटिंग और मेडिकल हिस्ट्री पर निर्भर करता है।'
                  : 'Indicative 2026 rates. Final quote depends on insurer underwriting.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
