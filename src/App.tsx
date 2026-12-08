import { useEffect, useState } from 'react';
import { AdSlotBanner } from './components/AdSlotBanner';
import { AdSupportSection } from './components/AdSupportSection';
import { ClaimRatiosSection } from './components/ClaimRatiosSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PremiumCalculator } from './components/PremiumCalculator';
import { QuoteAndFaqSection } from './components/QuoteAndFaqSection';
import { TrendingPlansSection } from './components/TrendingPlansSection';
import { Language, PlanCategory } from './data/insuranceData';

type CalcCategory = Exclude<PlanCategory, 'all'>;

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedPlanFilter, setSelectedPlanFilter] = useState<PlanCategory>('all');
  const [calcCategory, setCalcCategory] = useState<CalcCategory>('health');
  const [age, setAge] = useState<number>(30);
  const [coverLakhs, setCoverLakhs] = useState<number>(15);
  const [metroCity, setMetroCity] = useState<boolean>(true);
  const [addRider, setAddRider] = useState<boolean>(true);
  const [lockedMonthlyQuote, setLockedMonthlyQuote] = useState<number | null>(null);
  const [utmSource, setUtmSource] = useState<string | null>(null);
  const [utmCampaign, setUtmCampaign] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const source = params.get('utm_source');
    const campaign = params.get('utm_campaign');
    const urlLang = params.get('lang');
    if (source) setUtmSource(source);
    if (campaign) setUtmCampaign(campaign);
    if (urlLang === 'hi') setLang('hi');
  }, []);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEstimatePlan = (category: CalcCategory, defaultCoverLakhs: number) => {
    setCalcCategory(category);
    setCoverLakhs(defaultCoverLakhs);
    scrollToId('calculator');
  };

  const handleLockQuote = (estimatedMonthly: number) => {
    setLockedMonthlyQuote(estimatedMonthly);
    scrollToId('quote-form');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header lang={lang} onRequestQuote={() => scrollToId('quote-form')} />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          onLanguageChange={setLang}
          utmSource={utmSource}
          utmCampaign={utmCampaign}
        />

        <AdSlotBanner
          lang={lang}
          slotId="kavach-top-leaderboard-728x90"
          onSelectCategory={(cat) => {
            setCalcCategory(cat);
            setCoverLakhs(cat === 'health' ? 15 : 100);
            scrollToId('calculator');
          }}
        />

        <TrendingPlansSection
          lang={lang}
          selectedCategory={selectedPlanFilter}
          onSelectCategory={setSelectedPlanFilter}
          onEstimatePlan={handleEstimatePlan}
        />

        <PremiumCalculator
          lang={lang}
          category={calcCategory}
          onCategoryChange={setCalcCategory}
          age={age}
          onAgeChange={setAge}
          coverLakhs={coverLakhs}
          onCoverLakhsChange={setCoverLakhs}
          metroCity={metroCity}
          onMetroCityChange={setMetroCity}
          addRider={addRider}
          onAddRiderChange={setAddRider}
          onLockQuote={handleLockQuote}
        />

        <ClaimRatiosSection lang={lang} />

        <AdSupportSection
          lang={lang}
          utmSource={utmSource}
          onSimulateUtm={(src, cmp) => {
            setUtmSource(src);
            setUtmCampaign(cmp);
          }}
          onSelectTermQuote={() => {
            setCalcCategory('term');
            setCoverLakhs(100);
            scrollToId('calculator');
          }}
        />

        <QuoteAndFaqSection
          lang={lang}
          defaultCategory={calcCategory}
          estimatedMonthly={lockedMonthlyQuote}
          utmSource={utmSource}
          utmCampaign={utmCampaign}
        />
      </main>

      <Footer lang={lang} />
    </div>
  );
}
