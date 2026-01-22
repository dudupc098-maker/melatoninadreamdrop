'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Loader2, Lightbulb } from 'lucide-react';
import { getSleepTip } from '@/app/actions';

export function DynamicSleepTip() {
  const [tip, setTip] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTip = async () => {
    if (tip || isLoading) return;
    setIsLoading(true);
    setError(null);
    try {
      const pageContext = 'An upsell page for a melatonin-based sleep aid product called Melaton Gummies. The user has shown interest by reaching this step.';
      const result = await getSleepTip({ pageContext });
      setTip(result.sleepTip);
    } catch (err) {
      console.error('Failed to get sleep tip:', err);
      setError('Não foi possível carregar a dica. Tente novamente.');
      setTip('Tente relaxar com uma respiração profunda antes de dormir.'); // Fallback tip
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
      <PopoverTrigger asChild>
        <Button
          size="lg"
          className="bg-accent hover:bg-accent/90 text-accent-foreground w-full h-16 text-lg md:text-xl font-bold animate-pulse"
          onMouseEnter={() => {
            fetchTip();
            setIsPopoverOpen(true);
          }}
          onMouseLeave={() => setIsPopoverOpen(false)}
        >
          💚 QUERO DORMIR MELHOR AGORA
        </Button>
      </PopoverTrigger>
      <PopoverContent
        onMouseEnter={() => setIsPopoverOpen(true)}
        onMouseLeave={() => setIsPopoverOpen(false)}
        className="w-80 bg-popover border-primary shadow-lg"
        side="top"
        align="center"
      >
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none flex items-center text-primary">
              <Lightbulb className="w-4 h-4 mr-2" />
              Dica para um sono melhor
            </h4>
            {isLoading && (
              <div className="flex items-center justify-center p-4">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              </div>
            )}
            {tip && !isLoading && <p className="text-sm text-muted-foreground">{tip}</p>}
            {error && !isLoading && <p className="text-sm text-destructive">{error}</p>}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
