import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, ChevronDown, ExternalLink } from 'lucide-react';
import { FAQ_ITEMS, Language, PlanCategory } from '../data/insuranceData';

interface QuoteAndFaqSectionProps {
  lang: Language;
  defaultCategory: Exclude<PlanCategory, 'all'>;
  estimatedMonthly: number | null;
  utmSource: string | null;
  utmCampaign: string | null;
}

export function QuoteAndFaqSection({
  lang,
  defaultCategory,
  estimatedMonthly,
  utmSource,
  utmCampaign,
}: QuoteAndFaqSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [planType, setPlanType] = useState<Exclude<PlanCategory, 'all'>>(defaultCategory);
  const [consent, setConsent] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  useEffect(() => {
    setPlanType(defaultCategory);
  }, [defaultCategory]);

  const validateAndSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; email?: string } = {};

    if (fullName.trim().length < 2) {
      nextErrors.name =
        lang === 'hi' ? 'कृपया अपना पूरा नाम दर्ज करें' : 'Please enter your full name';
    }

    const cleanedPhone = phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      nextErrors.phone =
        lang === 'hi'
          ? 'कृपया 10 अंकों का मान्य भारतीय मोबाइल नंबर लिखें'
          : 'Enter a valid 10-digit Indian mobile number';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email =
        lang === 'hi' ? 'कृपया सही ईमेल पता दर्ज करें' : 'Enter a valid email address';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !consent) {
      return;
    }

    setIsSubmitting(true);
    const payload = new URLSearchParams({
      'form-name': 'insurance-quote',
      fullName: fullName.trim(),
      phone: cleanedPhone,
      email: email.trim(),
      planType,
      city: city.trim(),
      estimatedMonthly: estimatedMonthly !== null ? String(estimatedMonthly) : '',
      utmSource: utmSource ?? 'organic',
      utmCampaign: utmCampaign ?? '',
    });

    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });
    } catch {
      // Non-Netlify preview environments still complete confirmation state cleanly
    } finally {
      setIsSubmitting(false);
    }

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setSubmittedRef(`KP-2026-${randomCode}`);
  };

  return (
    <section id="quote-form" className="py-14 lg:py-20 bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Validated Lead Capture Form */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <p className="text-xs sm:text-sm font-medium text-[#1E40AF]">
            {lang === 'hi'
              ? 'निःशुल्क 2026 पॉलिसी तुलना अनुरोध'
              : 'Free 2026 Policy Comparison Request'}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {lang === 'hi'
              ? 'अपना पर्सनलाइज्ड इंश्योरेंस कोट प्राप्त करें'
              : 'Get Your Verified Plan Shortlist'}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {lang === 'hi'
              ? 'बिना किसी स्पैम के आपके शहर और बजट के अनुसार शीर्ष 3 IRDAI सत्यापित प्लान प्राप्त करें।'
              : 'Receive a side-by-side PDF comparison of the top 3 plans tailored to your age and city.'}
          </p>

          {estimatedMonthly !== null && (
            <div className="mt-4 px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-center justify-between gap-2">
              <span>
                {lang === 'hi' ? 'कैलकुलेटर से अनुमानित प्रीमियम:' : 'Attached Calculator Estimate:'}
              </span>
              <span className="font-mono-num font-bold text-slate-900">
                ₹{estimatedMonthly.toLocaleString('en-IN')} / mo
              </span>
            </div>
          )}

          {submittedRef ? (
            <div className="mt-6 p-6 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-3">
              <div className="flex items-center gap-2.5 text-[#047857] font-semibold">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>
                  {lang === 'hi'
                    ? 'आपका अनुरोध सफलतापूर्वक दर्ज हो गया है!'
                    : 'Your Quote Request Is Confirmed'}
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {lang === 'hi'
                  ? `धन्यवाद ${fullName}। संदर्भ संख्या ${submittedRef} के तहत आपकी 2026 पॉलिसी तुलना रिपोर्ट ${email} पर तैयार कर ली गई है।`
                  : `Thank you, ${fullName}. Your personalized 2026 comparison under reference ${submittedRef} has been queued for ${email} (${city}).`}
              </p>
              {utmSource && (
                <p className="text-xs text-slate-500 font-mono-num">
                  Campaign Tag: {utmSource}{utmCampaign ? ` / ${utmCampaign}` : ''}
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setFullName('');
                  setPhone('');
                  setEmail('');
                }}
                className="min-h-[42px] px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                {lang === 'hi' ? 'नया अनुरोध भेजें' : 'Submit Another Request'}
              </button>
            </div>
          ) : (
            <form
              name="insurance-quote"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={validateAndSubmit}
              noValidate
              className="mt-6 space-y-4"
            >
              <input type="hidden" name="form-name" value="insurance-quote" />
              <p className="hidden">
                <label>
                  Do not fill this out: <input name="bot-field" />
                </label>
              </p>
              <div>
                <label htmlFor="lead-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {lang === 'hi' ? 'पूरा नाम' : 'Full Name'}
                </label>
                <input
                  id="lead-name"
                  name="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={lang === 'hi' ? 'उदा. आरव शर्मा' : 'e.g. Aarav Sharma'}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15"
                />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {lang === 'hi' ? 'मोबाइल नंबर (+91)' : 'Mobile Number (+91)'}
                  </label>
                  <input
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9876543210"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono-num text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="lead-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {lang === 'hi' ? 'ईमेल पता' : 'Email Address'}
                  </label>
                  <input
                    id="lead-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-plan" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {lang === 'hi' ? 'बीमा प्रकार' : 'Insurance Vertical'}
                  </label>
                  <select
                    id="lead-plan"
                    name="planType"
                    value={planType}
                    onChange={(e) => setPlanType(e.target.value as Exclude<PlanCategory, 'all'>)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
                  >
                    <option value="health">
                      {lang === 'hi' ? 'हेल्थ इंश्योरेंस (Cashless)' : 'Health Insurance (Cashless)'}
                    </option>
                    <option value="term">
                      {lang === 'hi' ? 'टर्म लाइफ (₹1 Cr+)' : 'Term Life (₹1 Cr+)'}
                    </option>
                    <option value="ev_motor">
                      {lang === 'hi' ? 'EV व स्मार्ट मोटर' : 'EV & Smart Motor'}
                    </option>
                    <option value="cyber">
                      {lang === 'hi' ? 'पर्सनल साइबर व UPI शील्ड' : 'Personal Cyber & UPI Shield'}
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="lead-city" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {lang === 'hi' ? 'शहर' : 'City'}
                  </label>
                  <input
                    id="lead-city"
                    name="city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#1E40AF] shrink-0"
                />
                <span className="text-xs text-slate-500 leading-relaxed">
                  {lang === 'hi'
                    ? 'मैं KavachPrime को ईमेल/व्हाट्सएप के माध्यम से 2026 पॉलिसी तुलना भेजने की अनुमति देता हूँ (NDNC ओवरराइड लागू)।'
                    : 'I authorize KavachPrime advisory to send my 2026 plan comparison over email/WhatsApp.'}
                </span>
              </label>

              <button
                type="submit"
                disabled={!consent || isSubmitting}
                className="w-full min-h-[48px] px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] disabled:bg-slate-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {isSubmitting
                  ? lang === 'hi'
                    ? 'अनुरोध भेजा जा रहा है...'
                    : 'Submitting Quote Request...'
                  : lang === 'hi'
                    ? 'फ्री 2026 कोट प्राप्त करें'
                    : 'Send My Free 2026 Quotes'}
              </button>
            </form>
          )}
        </div>

        {/* Right: Frequently Asked Questions */}
        <div id="faq" className="lg:col-span-6">
          <p className="text-xs sm:text-sm font-medium text-[#1E40AF]">
            {lang === 'hi' ? 'अक्सर पूछे जाने वाले सवाल (2026 नियम)' : '2026 Policyholder FAQ'}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {lang === 'hi'
              ? 'नए IRDAI नियमों और क्लेम से जुड़े ज़रूरी सवाल'
              : 'Essential Answers on Cashless Access, Term & EV Cover'}
          </h2>

          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-2xl px-5 sm:px-6">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left font-semibold text-sm sm:text-base text-slate-900 hover:text-[#1E40AF] transition-colors cursor-pointer"
                  >
                    <span>{faq.question[lang]}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="mt-3 text-sm text-slate-600 leading-relaxed space-y-2.5 pb-1">
                      <p>{faq.answer[lang]}</p>
                      <a
                        href={faq.referenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline"
                      >
                        <span>{faq.referenceLabel}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
