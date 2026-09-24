import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/sections/HeroSection';
import { ProblemSection } from '@/sections/ProblemSection';
import { SolutionSection } from '@/sections/SolutionSection';
import { ShowcaseSection } from '@/sections/ShowcaseSection';
import { FeaturesSection } from '@/sections/FeaturesSection';
import { WorkflowSection } from '@/sections/WorkflowSection';
import { MobileShowcase } from '@/sections/MobileShowcase';
import { PrivacySection } from '@/sections/PrivacySection';
import { CtaSection } from '@/sections/CtaSection';

function App() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <ShowcaseSection />
        <FeaturesSection />
        <WorkflowSection />
        <MobileShowcase />
        <PrivacySection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
