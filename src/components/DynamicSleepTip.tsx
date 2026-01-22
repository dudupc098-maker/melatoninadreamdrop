'use client';

import { Button } from '@/components/ui/button';

export function DynamicSleepTip() {
  return (
    <a href="#offers" className="w-full">
      <Button
        size="lg"
        className="w-full h-16 text-lg md:text-xl font-bold uppercase text-white rounded-full bg-gradient-to-r from-green-700 to-green-600 hover:from-green-800 hover:to-green-700 hover:scale-105 transition-transform duration-300 ease-in-out animate-pulse-subtle"
      >
        QUERO DORMIR MELHOR AGORA!
      </Button>
    </a>
  );
}
