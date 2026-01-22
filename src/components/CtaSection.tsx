import { DynamicSleepTip } from '@/components/DynamicSleepTip';
import { Button } from '@/components/ui/button';

export function CtaSection() {
  return (
    <section id="cta" className="py-12 md:py-16">
      <div className="container mx-auto px-4 flex flex-col items-center gap-4 max-w-lg">
        <DynamicSleepTip />
        <Button
          variant="ghost"
          className="text-red-400/80 hover:bg-destructive/20 hover:text-red-400 w-full"
        >
          ❌ REJEITAR OFERTA EXCLUSIVA 😔
        </Button>
      </div>
    </section>
  );
}
