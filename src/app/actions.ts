'use server';

import { generateSleepTip, type DynamicSleepTipInput, type DynamicSleepTipOutput } from '@/ai/flows/dynamic-sleep-tip';
import { toast } from '@/hooks/use-toast';

export async function getSleepTip(input: DynamicSleepTipInput): Promise<DynamicSleepTipOutput> {
  try {
    const output = await generateSleepTip(input);
    return output;
  } catch (error) {
    console.error('Error generating sleep tip:', error);
    // In a real app, you might want to throw a more specific error
    // or return a default/fallback tip.
    throw new Error('Failed to generate sleep tip.');
  }
}
