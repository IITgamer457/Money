import { ArrowUpRight, ExternalLink, Megaphone } from 'lucide-react';
import { Language, OFFICIAL_LINKS } from '../data/insuranceData';

interface AdSupportSectionProps {
  lang: Language;
  utmSource: string | null;
  onSimulateUtm: (source: string | null, campaign: string | null) => void;
  onSelectTermQuote: () => void;
}

export function AdSupportSection({
  lang,
  utmSource,
  onSimulateUtm,
  onSelectTermQuote,
}: AdSupportSectionProps) {
  const verifiedPortals = [
    { name: 'HDFC ERGO Health & Cyber', url: OFFICIAL_LINKS.hdfcErgo },
    { name: 'Niva Bupa ReAssure 2.0', url: OFFICIAL_LINKS.nivaBupa },
    { name: 'Axis Max Life Term', url: OFFICIAL_LINKS.axisMaxLife },
    { name: 'ICICI Prudential Life', url: OFFICIAL_LINKS.iciciPruLife },
    { name: 'Go Digit EV & Motor', url: OFFICIAL_LINKS.goDigit },
    { name: 'LIC of India Official', url: OFFICIAL_LINKS.licIndia },
  ];

  return (
    <section id="ad-network" className="py-14 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Paid Ad Campaign & Conversion Tracking Architecture */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs sm:text-sm font-medium text-[#1E40AF]">
              {lang === 'hi'
                ? 'विज्ञापन व कैंपेन रेडी आर्किटेक्चर (Google / Meta / Display Ads)'
                : 'Ad-Ready Architecture · UTM Tracking & Native IAB Placements'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              {lang === 'hi'
                ? 'Google Ads, Meta कैंपेन और डायरेक्ट इंश्योरर विज्ञापन सपोर्ट के लिए तैयार'
                : 'Built for High-Converting Ad Campaigns & Clean Display Monetization'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {lang === 'hi'
                ? 'यह लैंडिंग पेज शून्य लेआउट शिफ्ट (0 CLS) के साथ रिस्पॉन्सिव IAB विज्ञापन स्लॉट (728×90 डेस्कटॉप, 320×100 मोबाइल और 300×250 मीडियम रेक्टैंगल) सपोर्ट करता है और Google/Meta विज्ञापनों से आने वाले UTM पैरामीटर को स्वतः लीड फॉर्म में जोड़ता है।'
                : 'Engineered with zero-CLS responsive IAB ad containers (728×90 desktop, 320×100 Android mobile, and 300×250 rectangle) plus automatic UTM campaign attribution that passes ad source parameters directly into lead submissions.'}
            </p>

            {/* Interactive UTM Campaign Simulator */}
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-3">
                <Megaphone className="w-4 h-4 text-[#1E40AF]" />
                <span>
                  {lang === 'hi'
                    ? 'लाइव Ad कैंपेन UTM एट्रिब्यूशन टेस्ट करें:'
                    : 'Test Live Paid-Ad UTM Attribution:'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onSimulateUtm('google_ads', 'term_1cr_2026')}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    utmSource === 'google_ads'
                      ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  Google Search Ad
                </button>
                <button
                  type="button"
                  onClick={() => onSimulateUtm('meta_reels', 'ev_health_combo')}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    utmSource === 'meta_reels'
                      ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  Meta / Instagram Ad
                </button>
                <button
                  type="button"
                  onClick={() => onSimulateUtm(null, null)}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    utmSource === null
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {lang === 'hi' ? 'ऑर्गेनिक रीसेट' : 'Reset Organic'}
                </button>
              </div>
            </div>

            {/* Verified Direct Official Insurer Directory */}
            <div className="pt-2">
              <p className="text-xs font-semibold text-slate-500 mb-3">
                {lang === 'hi'
                  ? 'सत्यापित आधिकारिक इंश्योरेंस पार्टनर पोर्टल्स:'
                  : 'Verified Official Insurer Portals (Direct Clickable Links):'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {verifiedPortals.map((portal) => (
                  <a
                    key={portal.name}
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-200 hover:border-[#1E40AF]/40 hover:bg-slate-50 flex items-center justify-between gap-2 text-xs sm:text-sm font-medium text-slate-800 transition-colors"
                  >
                    <span className="truncate">{portal.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: IAB 300x250 Medium Rectangle Native Ad Unit */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <aside
              aria-label="Sponsored 300x250 Advertisement Slot"
              data-ad-slot="kavach-mrec-300x250"
              data-ad-format="300x250-native"
              className="w-full max-w-[340px] bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 pb-3 border-b border-slate-200">
                  <span>{lang === 'hi' ? 'प्रायोजित विज्ञापन' : 'Advertisement'}</span>
                  <span>300×250 Slot</span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 leading-snug">
                  {lang === 'hi'
                    ? 'Axis Max Life Smart Term Plan Plus'
                    : 'Axis Max Life Smart Term Plan Plus'}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {lang === 'hi'
                    ? '99.65% क्लेम सेटलमेंट रेशियो के साथ ₹1 करोड़ टर्म कवर ₹610/माह से शुरू। 60 वर्ष की आयु में स्पेशल एग्ज़िट विकल्प।'
                    : 'Lock ₹1 Crore protection from ₹610/month with 99.65% CSR and 100% base premium Special Exit option at age 60.'}
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={onSelectTermQuote}
                  className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {lang === 'hi' ? 'टर्म प्रीमियम देखें' : 'Calculate ₹1 Cr Quote'}
                </button>
                <a
                  href={OFFICIAL_LINKS.axisMaxLife}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[42px] px-4 py-2 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>{lang === 'hi' ? 'ऑफिशियल प्लान देखें' : 'View Official Insurer Page'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
