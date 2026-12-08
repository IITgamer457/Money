import { useState } from 'react';
import { ArrowRight, PhoneCall, ShieldCheck } from 'lucide-react';
import { HERO_IMAGE, Language, UI_COPY } from '../data/insuranceData';

interface HeroSectionProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  utmSource: string | null;
  utmCampaign: string | null;
}

export function HeroSection({
  lang,
  onLanguageChange,
  utmSource,
  utmCampaign,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-6 pb-12 lg:pt-10 lg:pb-16">
        {/* Utility strip above hero split: quiet metadata + language switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            {UI_COPY.hero.meta[lang]}
          </p>

          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200/80 shrink-0"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`min-h-[36px] px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('hi')}
              className={`min-h-[36px] px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'hi'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        {utmSource && (
          <div className="mt-5 px-4 py-2.5 rounded-lg bg-[#1E40AF]/5 border border-[#1E40AF]/20 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-700">
            <span>
              {lang === 'hi'
                ? `अभियान लिंक सक्रिय: ${utmSource} · विशेष 2026 ऑनलाइन तुलना दरें लागू`
                : `Active Ad Campaign Attribution: ${utmSource}${utmCampaign ? ` · ${utmCampaign}` : ''} · 2026 Direct Comparison Rates Applied`}
            </span>
            <a
              href="#quote-form"
              className="font-semibold text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
            >
              {lang === 'hi' ? 'ऑफर क्लेम करें' : 'Claim Campaign Quote'}
            </a>
          </div>
        )}

        {/* 2-Column Hero Split with equal height stretch */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h1 className="font-display text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.1] font-bold tracking-tight text-slate-900 text-balance">
              {UI_COPY.hero.headline[lang]}
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-[60ch]">
              {UI_COPY.hero.subhead[lang]}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#trending-plans"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
              >
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#calculator"
                className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 text-sm sm:text-base font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
              >
                {UI_COPY.hero.secondaryCta[lang]}
              </a>
            </div>

            <div className="mt-7 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500">
              <a
                href="tel:+9118002679090"
                className="inline-flex items-center gap-2 font-medium text-slate-700 hover:text-[#1E40AF] transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-[#1E40AF]" />
                <span>
                  {lang === 'hi'
                    ? 'टोल-फ्री सलाह: 1800-267-9090'
                    : 'Toll-Free Advisory: 1800-267-9090'}
                </span>
              </a>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                |
              </span>
              <span>
                {lang === 'hi'
                  ? 'कोई स्पैम कॉल नहीं · 100% डिजिटल पॉलिसी'
                  : 'Zero Spam Policy · Instant Digital Issuance'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt={
                    lang === 'hi'
                      ? 'सुरक्षित भविष्य के साथ आधुनिक भारतीय परिवार'
                      : 'Modern Indian family smiling in a sunlit contemporary home protected by 2026 health and term cover'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-700 text-center">
                  <ShieldCheck className="w-12 h-12 text-[#1E40AF] mb-3" />
                  <p className="font-display font-semibold text-lg">
                    {UI_COPY.hero.caption[lang]}
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5 sm:p-6">
                <p className="text-xs sm:text-sm font-medium text-white/95">
                  {UI_COPY.hero.caption[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column KPI Strip directly below Hero split */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-slate-200">
          {UI_COPY.hero.kpis.map((kpi) => (
            <div key={kpi.value} className="space-y-1">
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {kpi.value}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                {kpi.label[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
