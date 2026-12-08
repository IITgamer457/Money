import { useState } from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import {
  INSURER_CSR_DATA,
  Language,
  OFFICIAL_LINKS,
  TESTIMONIALS,
} from '../data/insuranceData';

interface ClaimRatiosSectionProps {
  lang: Language;
}

export function ClaimRatiosSection({ lang }: ClaimRatiosSectionProps) {
  const [insurerFilter, setInsurerFilter] = useState<'all' | 'life' | 'general'>('all');

  const filteredRows =
    insurerFilter === 'all'
      ? INSURER_CSR_DATA
      : INSURER_CSR_DATA.filter((row) => row.type === insurerFilter);

  return (
    <section id="claim-ratios" className="py-14 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#1E40AF]">
              {lang === 'hi'
                ? 'IRDAI क्लेम सेटलमेंट डेटा व प्रमाण'
                : 'Verified IRDAI Claim Settlement Benchmarks'}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              {lang === 'hi'
                ? 'पॉलिसी चुनने से पहले क्लेम सेटलमेंट रेशियो (CSR) जांचें'
                : 'Compare 2026 Insurer Claim Ratios & Settlement Speeds'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter insurer category"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={insurerFilter === 'all'}
              onClick={() => setInsurerFilter('all')}
              className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                insurerFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              {lang === 'hi' ? 'सभी कंपनियाँ' : 'All Insurers'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={insurerFilter === 'life'}
              onClick={() => setInsurerFilter('life')}
              className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                insurerFilter === 'life' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              {lang === 'hi' ? 'टर्म लाइफ' : 'Life / Term'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={insurerFilter === 'general'}
              onClick={() => setInsurerFilter('general')}
              className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                insurerFilter === 'general' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              {lang === 'hi' ? 'हेल्थ व मोटर' : 'Health & Motor'}
            </button>
          </div>
        </div>

        {/* Clean Responsive Tabular Data Table */}
        <div className="mt-8 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-500">
                  <th className="py-3.5 px-5">{lang === 'hi' ? 'इंश्योरर नाम' : 'Insurer'}</th>
                  <th className="py-3.5 px-4">{lang === 'hi' ? 'क्लेम रेशियो (CSR)' : 'Claim Ratio (CSR)'}</th>
                  <th className="py-3.5 px-4">{lang === 'hi' ? 'सेटलमेंट समय' : 'Turnaround Speed'}</th>
                  <th className="py-3.5 px-4">{lang === 'hi' ? '2026 प्रमुख प्लान' : 'Trending 2026 Plan'}</th>
                  <th className="py-3.5 px-4">{lang === 'hi' ? 'स्थिति' : 'Benchmark Note'}</th>
                  <th className="py-3.5 px-5 text-right">{lang === 'hi' ? 'पोर्टल' : 'Official Link'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredRows.map((row) => (
                  <tr key={row.insurer} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-5 font-semibold text-slate-900 whitespace-nowrap">
                      {row.insurer}
                    </td>
                    <td className="py-4 px-4 font-mono-num font-bold text-[#047857] whitespace-nowrap">
                      {row.csrPercent}
                    </td>
                    <td className="py-4 px-4 text-slate-700 whitespace-nowrap">
                      {row.claimTurnaround[lang]}
                    </td>
                    <td className="py-4 px-4 text-slate-700 whitespace-nowrap">
                      {row.flagshipPlan}
                    </td>
                    <td className="py-4 px-4 text-xs font-medium text-slate-600 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#047857]" />
                        <span>{row.statusLabel[lang]}</span>
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <a
                        href={row.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline"
                      >
                        <span>{lang === 'hi' ? 'आधिकारिक साइट' : 'Visit Portal'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span>
              {lang === 'hi'
                ? 'स्रोत: IRDAI सार्वजनिक प्रकटीकरण व जनरल इंश्योरेंस काउंसिल डेटा (2025–2026)'
                : 'Source: IRDAI Public Disclosures & General Insurance Council Benchmarks'}
            </span>
            <div className="flex items-center gap-4">
              <a
                href={OFFICIAL_LINKS.irdai}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-700 hover:text-[#1E40AF] inline-flex items-center gap-1"
              >
                <span>IRDAI.gov.in</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={OFFICIAL_LINKS.giCouncil}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-700 hover:text-[#1E40AF] inline-flex items-center gap-1"
              >
                <span>GICouncil.in</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Adjacent Claim-to-Proof Verified Outcomes */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-medium">
                  <span>{item.claimType[lang]} · {item.city}</span>
                  <span className="font-mono-num font-bold text-[#047857]">
                    {item.settledAmount} · {item.settlementTime[lang]}
                  </span>
                </div>
                <blockquote className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  “{item.quote[lang]}”
                </blockquote>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 text-xs sm:text-sm">
                <span className="font-semibold text-slate-900">{item.name}</span>
                <span className="text-slate-400 mx-2">·</span>
                <span className="text-slate-500">{item.role[lang]}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
