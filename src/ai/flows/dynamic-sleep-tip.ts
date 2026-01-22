'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating dynamic sleep tips.
 *
 * The flow takes the current page context as input and returns a helpful sleep tip.
 * The sleep tip is generated based on the page context, providing users with relevant
 * information to improve their sleep.
 *
 * @exports {
 *   generateSleepTip,
 *   DynamicSleepTipInput,
 *   DynamicSleepTipOutput,
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for the dynamic sleep tip flow.
 */
const DynamicSleepTipInputSchema = z.object({
  pageContext: z
    .string()
    .describe(
      'The context of the current page, including information about the product and user.'
    ),
});

/**
 * Type definition for the input to the dynamic sleep tip flow.
 */
export type DynamicSleepTipInput = z.infer<typeof DynamicSleepTipInputSchema>;

/**
 * Output schema for the dynamic sleep tip flow.
 */
const DynamicSleepTipOutputSchema = z.object({
  sleepTip: z.string().describe('A helpful sleep tip based on the page context.'),
});

/**
 * Type definition for the output of the dynamic sleep tip flow.
 */
export type DynamicSleepTipOutput = z.infer<typeof DynamicSleepTipOutputSchema>;

/**
 * Generates a dynamic sleep tip based on the given page context.
 * @param input The input object containing the page context.
 * @returns A promise that resolves to the generated sleep tip.
 */
export async function generateSleepTip(input: DynamicSleepTipInput): Promise<DynamicSleepTipOutput> {
  return dynamicSleepTipFlow(input);
}

const dynamicSleepTipPrompt = ai.definePrompt({
  name: 'dynamicSleepTipPrompt',
  input: {schema: DynamicSleepTipInputSchema},
  output: {schema: DynamicSleepTipOutputSchema},
  prompt: `You are a sleep expert providing helpful and actionable sleep tips.

  Based on the context of the page, generate a short and helpful sleep tip to encourage
  users to improve their sleep and consider purchasing the product.

  Page context: {{{pageContext}}}

  Sleep Tip:`,
});

const dynamicSleepTipFlow = ai.defineFlow(
  {
    name: 'dynamicSleepTipFlow',
    inputSchema: DynamicSleepTipInputSchema,
    outputSchema: DynamicSleepTipOutputSchema,
  },
  async input => {
    const {output} = await dynamicSleepTipPrompt(input);
    return output!;
  }
);
