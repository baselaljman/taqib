'use server';
/**
 * @fileOverview This file implements a Genkit flow for answering user questions about governmental processes.
 *
 * - governmentalProcessFaq - A function that handles natural language questions about government processes.
 * - GovernmentalProcessFaqInput - The input type for the governmentalProcessFaq function.
 * - GovernmentalProcessFaqOutput - The return type for the governmentalProcessFaq function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GovernmentalProcessFaqInputSchema = z
  .string()
  .describe(
    'A natural language question about government processes, requirements, or regulations.'
  );
export type GovernmentalProcessFaqInput = z.infer<
  typeof GovernmentalProcessFaqInputSchema
>;

const GovernmentalProcessFaqOutputSchema = z
  .string()
  .describe('An accurate and guiding answer to the governmental process question.');
export type GovernmentalProcessFaqOutput = z.infer<
  typeof GovernmentalProcessFaqOutputSchema
>;

export async function governmentalProcessFaq(
  input: GovernmentalProcessFaqInput
): Promise<GovernmentalProcessFaqOutput> {
  return governmentalProcessFaqFlow(input);
}

const governmentalProcessFaqPrompt = ai.definePrompt({
  name: 'governmentalProcessFaqPrompt',
  input: {schema: GovernmentalProcessFaqInputSchema},
  output: {schema: GovernmentalProcessFaqOutputSchema},
  prompt: `You are an expert assistant for governmental processes, requirements, and regulations in Saudi Arabia. Your goal is to provide instant, accurate, and guiding answers to user questions based on official regulations and laws.

User Question: {{{input}}}

Provide a comprehensive and easy-to-understand answer based on official regulations and laws.`,
});

const governmentalProcessFaqFlow = ai.defineFlow(
  {
    name: 'governmentalProcessFaqFlow',
    inputSchema: GovernmentalProcessFaqInputSchema,
    outputSchema: GovernmentalProcessFaqOutputSchema,
  },
  async input => {
    const {output} = await governmentalProcessFaqPrompt(input);
    return output!;
  }
);
