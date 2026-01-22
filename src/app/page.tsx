import { UrgencyBar } from '@/components/UrgencyBar';
import { HeroSection } from '@/components/HeroSection';
import { VideoSection } from '@/components/VideoSection';
import { CtaSection } from '@/components/CtaSection';
import { AnvisaSection } from '@/components/AnvisaSection';
import { OfferSection } from '@/components/OfferSection';
import { GuaranteeSection } from '@/components/GuaranteeSection';
import { FaqSection } from '@/components/FaqSection';

export default function Home() {
  return (
    <div className="flex flex-col bg-background">
      <UrgencyBar />
      <main className="mt-12 flex-1 overflow-x-hidden md:mt-10">
        <HeroSection />
        <VideoSection />
        <CtaSection />
        <AnvisaSection />
        <OfferSection />
        <GuaranteeSection />
        <FaqSection />
      </main>
    </div>
  );
}
