import { DynamicSleepTip } from '@/components/DynamicSleepTip';

export function CtaSection() {
  return (
    <section id="cta" className="py-12 md:py-16">
      <div className="container mx-auto px-4 flex flex-col items-center gap-4 max-w-lg">
        <DynamicSleepTip />
      </div>
    </section>
  );
}
