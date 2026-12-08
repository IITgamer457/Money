import { useState } from 'react';
import { ArrowUpRight, Calculator, Check, Shield } from 'lucide-react';
import {
  Language,
  PlanCategory,
  TRENDING_PLANS,
} from '../data/insuranceData';

interface TrendingPlansSectionProps {
  lang: Language;
  selectedCategory: PlanCategory;
  onSelectCategory: (category: PlanCategory) => void;
  onEstimatePlan: (category: Exclude<PlanCategory, 'all'>, defaultCoverLakhs: number) => void;
}

export function TrendingPlansSection({
  lang,
  selectedCategory,
  onSelectCategory,
  onEstimatePlan,
}: TrendingPlansSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filterOptions: { key: PlanCategory; label: { en: string; hi: string } }[] = [
    { key: 'all', label: { en: 'All 2026 Trends', hi: 'सभी 2026 ट्रेंड्स' } },
    { key: 'health', label: { en: 'Health', hi: 'हेल्थ' } },
    { key: 'term', label: { en: 'Term Life', hi: 'टर्म लाइफ' } },
    { key: 'ev_motor', label: { en: 'EV & Motor', hi: 'EV व मोटर' } },
    { key: 'cyber', label: { en: 'Cyber Shield', hi: 'साइबर शील्ड' } },
  ];

  const visiblePlans =
    selectedCategory === 'all'
      ? TRENDING_PLANS
      : TRENDING_PLANS.filter((plan) => plan.category === selectedCategory);

  return (
    <section id="trending-plans" className="py-14 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#1E40AF]">
              {lang === 'hi'
                ? '2026 बाज़ार अनुसंधान · शीर्ष ट्रेंडिंग बीमा श्रेणियाँ'
                : '2026 Market Research · Top Trending Insurance Categories'}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              {lang === 'hi'
                ? 'आज भारत में सबसे ज़्यादा चुने जाने वाले 4 इंश्योरेंस प्लान'
                : 'Four High-Demand Insurance Covers Shaping India in 2026'}
            </h2>
          </div>

          {/* Interactive category filter control */}
          <div
            role="tablist"
            aria-label="Filter insurance categories"
            className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto max-w-full"
          >
            {filterOptions.map((opt) => {
              const active = selectedCategory === opt.key;
              return (
                <button
                  key={opt.key}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onSelectCategory(opt.key)}
                  className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {visiblePlans.map((plan) => {
            const imgBroken = failedImages[plan.id];
            return (
              <article
                key={plan.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden relative border-b border-slate-100">
                    {!imgBroken ? (
                      <img
                        src={plan.image}
                        alt={plan.imageAlt[lang]}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [plan.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-700">
                        <Shield className="w-10 h-10 text-[#1E40AF] mb-2" />
                        <span className="font-display font-semibold text-base text-center">
                          {plan.title[lang]}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-7">
                    {/* Clean unboxed metadata line */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-medium">
                      <span>{plan.metaLine[lang]}</span>
                      <span className="font-mono-num text-slate-900 font-semibold">
                        {plan.startingPrice[lang]}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                      {plan.numberIndex}. {plan.title[lang]}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-[#1E40AF]">
                      {plan.subtitle[lang]}
                    </p>

                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {plan.summary[lang]}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                      {plan.highlights[lang].map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Verified Top Insurer Plans with Clickable Official Links */}
                    <div className="mt-6 pt-5 border-t border-slate-100">
                      <p className="text-xs font-semibold text-slate-500 mb-3">
                        {lang === 'hi'
                          ? '2026 में प्रमुख पॉलिसियाँ (आधिकारिक लिंक):'
                          : 'Leading 2026 Policies (Verified Official Links):'}
                      </p>
                      <div className="space-y-2">
                        {plan.topPlans.map((item) => (
                          <a
                            key={item.name}
                            href={item.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200/70 transition-colors group"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-slate-900 truncate">
                                {item.insurer} — {item.name}
                              </div>
                              <div className="text-xs text-slate-500 truncate">
                                {item.standout[lang]}
                              </div>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#1E40AF] shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onEstimatePlan(plan.category, plan.calculatorDefaultCoverLakhs)
                    }
                    className="w-full min-h-[46px] px-4 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-slate-900 hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Calculator className="w-4 h-4" />
                    <span>
                      {lang === 'hi'
                        ? 'इस श्रेणी का प्रीमियम कैलकुलेट करें'
                        : 'Estimate Premium in Calculator'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
