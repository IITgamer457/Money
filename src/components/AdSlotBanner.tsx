import { ExternalLink } from 'lucide-react';
import { Language, OFFICIAL_LINKS } from '../data/insuranceData';

interface AdSlotBannerProps {
  lang: Language;
  slotId: string;
  onSelectCategory: (category: 'health' | 'term') => void;
}

export function AdSlotBanner({ lang, slotId, onSelectCategory }: AdSlotBannerProps) {
  return (
    <aside
      aria-label="Sponsored Insurance Partner Banner"
      data-ad-slot={slotId}
      data-ad-format="responsive-leaderboard"
      className="bg-[#F8FAFC] py-5 border-b border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[970px] mx-auto bg-white border border-slate-200 rounded-xl px-4 py-3.5 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
              <span>{lang === 'hi' ? 'विज्ञापन · प्रायोजित पार्टनर' : 'Advertisement · Direct Insurer Partner'}</span>
              <span aria-hidden="true">·</span>
              <span>728×90 / Mobile Responsive Slot</span>
            </div>
            <p className="text-sm sm:text-base font-semibold text-slate-900 truncate">
              {lang === 'hi'
                ? 'HDFC ERGO Optima Secure+: पहले दिन से 2x हेल्थ कवर और ज़ीरो-डिडक्शन क्लेम'
                : 'HDFC ERGO Optima Secure+: 2x Health Cover from Day 1 with Zero Consumable Deductions'}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onSelectCategory('health')}
              className="flex-1 sm:flex-initial min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1E40AF] bg-[#1E40AF]/10 hover:bg-[#1E40AF]/15 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              {lang === 'hi' ? 'प्रीमियम देखें' : 'Check Plan'}
            </button>
            <a
              href={OFFICIAL_LINKS.hdfcErgo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>{lang === 'hi' ? 'आधिकारिक साइट' : 'Official Site'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
