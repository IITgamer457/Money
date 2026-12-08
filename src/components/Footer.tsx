import { ExternalLink, Mail, PhoneCall } from 'lucide-react';
import { Language, OFFICIAL_LINKS } from '../data/insuranceData';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-white inline-block"
            >
              KavachPrime
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {lang === 'hi'
                ? 'भारत के लिए स्वतंत्र 2026 इंश्योरेंस तुलना और क्लेम-केंद्रित सलाहकार प्लेटफ़ॉर्म।'
                : 'Independent 2026 insurance research, comparison, and claim-focused advisory built for Indian households and EV owners.'}
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs sm:text-sm">
              <a
                href="tel:+9118002679090"
                className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>1800-267-9090</span>
              </a>
              <a
                href="mailto:advisory@kavachprime.in"
                className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>advisory@kavachprime.in</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h3 className="font-semibold text-white">
              {lang === 'hi' ? 'पेज सेक्शन्स' : 'Navigation'}
            </h3>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#trending-plans" className="hover:text-white transition-colors">
                  {lang === 'hi' ? '2026 ट्रेंडिंग प्लान्स' : 'Trending 2026 Plans'}
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-white transition-colors">
                  {lang === 'hi' ? 'प्रीमियम कैलकुलेटर' : 'Premium Calculator'}
                </a>
              </li>
              <li>
                <a href="#claim-ratios" className="hover:text-white transition-colors">
                  {lang === 'hi' ? 'क्लेम सेटलमेंट रेशियो' : 'Claim Ratios (CSR)'}
                </a>
              </li>
              <li>
                <a href="#quote-form" className="hover:text-white transition-colors">
                  {lang === 'hi' ? 'फ्री कोट अनुरोध' : 'Request Free Quote'}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <h3 className="font-semibold text-white">
              {lang === 'hi' ? 'नियामक व आधिकारिक लिंक' : 'Regulator & Official Resources'}
            </h3>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a
                  href={OFFICIAL_LINKS.irdai}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>IRDAI Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.giCouncil}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>General Insurance Council (Cashless Everywhere)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.ombudsman}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Insurance Ombudsman India</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © 2026 KavachPrime Insurance Advisory.{' '}
            {lang === 'hi'
              ? 'बीमा आग्रह की विषय-वस्तु है। खरीदने से पहले आधिकारिक पॉलिसी ब्रोशर ध्यान से पढ़ें।'
              : 'Insurance is the subject matter of solicitation. Read official policy wordings carefully before purchase.'}
          </p>
          <p className="whitespace-nowrap">
            {lang === 'hi' ? 'Android व डेस्कटॉप अनुकूलित' : 'Android & Desktop Responsive'}
          </p>
        </div>
      </div>
    </footer>
  );
}
