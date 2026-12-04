import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ValueStrip } from "@/components/ValueStrip";
import { ProblemSection } from "@/components/ProblemSection";
import { MemoryFramework } from "@/components/MemoryFramework";
import { GuideModules } from "@/components/GuideModules";
import { TechniqueFinder } from "@/components/TechniqueFinder";
import { SubjectCoverage } from "@/components/SubjectCoverage";
import { BonusResources } from "@/components/BonusResources";
import { PackageSummary } from "@/components/PackageSummary";
import { AudienceSection } from "@/components/AudienceSection";
import { StudyComparison } from "@/components/StudyComparison";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";
import { RevealObserver } from "@/components/RevealObserver";
import { siteConfig } from "@/lib/site-config";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-navy px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <ValueStrip />
        <ProblemSection />
        <MemoryFramework />
        <GuideModules />
        <TechniqueFinder />
        <SubjectCoverage />
        {siteConfig.bonusesIncluded && <BonusResources />}
        <PackageSummary />
        <AudienceSection />
        <StudyComparison />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyCTA />
      <RevealObserver />
    </>
  );
}
