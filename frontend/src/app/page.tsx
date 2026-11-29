import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorks } from "@/components/HowItWorks";
import { IndustriesWeServe } from "@/components/IndustriesWeServe";
import { MarketCountriesSection } from "@/components/MarketCountriesSection";
import { OurGlobalAdvantage } from "@/components/OurGlobalAdvantage";
import { RequestProposal } from "@/components/RequestProposal";
import { TopBarAndHeader } from "@/components/TopBarAndHeader";
import { WhatWeDo } from "@/components/WhatWeDo";
import { WhySteerlink } from "@/components/WhySteerlink";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <TopBarAndHeader />
      <HeroSection />
      <MarketCountriesSection />
      <WhySteerlink />
      <WhatWeDo />
      <OurGlobalAdvantage />
      <IndustriesWeServe />
      <HowItWorks />
      <RequestProposal />
      <Footer />
    </main>
  );
}