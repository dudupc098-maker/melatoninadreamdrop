import { DynamicSleepTip } from '@/components/DynamicSleepTip';
import { Button } from '@/components/ui/button';

export function CtaSection() {
  return (
    <section id="cta" className="py-12 md:py-16">
      <div className="container mx-auto px-4 flex flex-col items-center gap-4 max-w-lg">
        <DynamicSleepTip />
        <a href="/downsell" className="w-full">
          <Button
            size="lg"
            className="w-full h-16 text-lg md:text-xl font-bold uppercase text-white rounded-full bg-gradient-to-r from-[#C62828] to-[#FF3B3B] hover:scale-105 transition-transform duration-300 ease-in-out"
          >
            REJEITAR OFERTA EXCLUSIVA 😔
          </Button>
        </a>
      </div>
    </section>
  );
}
