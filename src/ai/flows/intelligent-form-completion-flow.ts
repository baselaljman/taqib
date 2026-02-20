'use server';
/**
 * @fileOverview This file implements a Genkit flow for intelligently pre-filling government forms.
 *
 * - intelligentFormCompletion - A function that handles the pre-filling process.
 * - IntelligentFormCompletionInput - The input type for the intelligentFormCompletion function.
 * - IntelligentFormCompletionOutput - The return type for the intelligentFormCompletion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const IntelligentFormCompletionInputSchema = z.object({
  userProfile: z.record(z.string(), z.string()).describe('Current user profile data, e.g., {"name": "John Doe", "address": "123 Main St"}.'),
  previousSubmissions: z.array(z.record(z.string(), z.any())).optional().describe('A list of previous form submissions, which can be used to infer common data patterns.'),
  formTemplate: z.string().describe('A description of the form fields to be pre-filled, e.g., "name, dateOfBirth, nationalId, address, serviceType".'),
});
export type IntelligentFormCompletionInput = z.infer<typeof IntelligentFormCompletionInputSchema>;

// Output Schema
const IntelligentFormCompletionOutputSchema = z.object({
  prefilledForm: z.record(z.string(), z.any()).describe('A JSON object containing the pre-filled form data, with keys matching the requested form fields.'),
});
export type IntelligentFormCompletionOutput = z.infer<typeof IntelligentFormCompletionOutputSchema>;

// Wrapper function
export async function intelligentFormCompletion(input: IntelligentFormCompletionInput): Promise<IntelligentFormCompletionOutput> {
  return intelligentFormCompletionFlow(input);
}

// Define the Genkit Prompt
const intelligentFormCompletionPrompt = ai.definePrompt({
  name: 'intelligentFormCompletionPrompt',
  input: {schema: IntelligentFormCompletionInputSchema},
  output: {schema: IntelligentFormCompletionOutputSchema},
  prompt: `You are an AI assistant designed to intelligently pre-fill government forms. Your goal is to help users complete applications quickly and minimize manual input errors by using their provided profile and past submission history.

Based on the following information, pre-fill the form fields described in the 'formTemplate'. If information is missing or unclear, indicate where assumptions were made or leave the field blank if it cannot be reasonably inferred.

User Profile:
{{{JSON userProfile}}}

Previous Submissions (if available):
{{#if previousSubmissions}}
  {{JSON previousSubmissions}}
{{else}}
  No previous submissions available.
{{/if}}

Form Fields to Pre-fill (formTemplate):
{{{formTemplate}}}

Please provide the output as a JSON object with keys corresponding to the form fields. Ensure all fields from the formTemplate are considered.
`,
});

// Define the Genkit Flow
const intelligentFormCompletionFlow = ai.defineFlow(
  {
    name: 'intelligentFormCompletionFlow',
    inputSchema: IntelligentFormCompletionInputSchema,
    outputSchema: IntelligentFormCompletionOutputSchema,
  },
  async (input) => {
    const {output} = await intelligentFormCompletionPrompt(input);
    if (!output) {
      throw new Error('Failed to pre-fill the form. No output from AI.');
    }
    return output;
  }
);
