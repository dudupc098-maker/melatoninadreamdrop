'use client';

import { Button } from '@/components/ui/button';

export function DynamicSleepTip() {
  return (
    <Button
      size="lg"
      className="bg-accent hover:bg-accent/90 text-accent-foreground w-full h-16 text-lg md:text-xl font-bold animate-pulse"
    >
      💚 QUERO DORMIR MELHOR AGORA
    </Button>
  );
}
