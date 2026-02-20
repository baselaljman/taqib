'use server';
/**
 * @fileOverview A Genkit flow for reviewing governmental documents for compliance.
 *
 * - documentComplianceReview - A function that handles the document compliance review process.
 * - DocumentComplianceReviewInput - The input type for the documentComplianceReview function.
 * - DocumentComplianceReviewOutput - The return type for the documentComplianceReview function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DocumentComplianceReviewInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      "A governmental document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  documentPurpose: z.string().describe('The purpose or context of the governmental document (e.g., "visa application form", "business license renewal").'),
});
export type DocumentComplianceReviewInput = z.infer<typeof DocumentComplianceReviewInputSchema>;

const DocumentComplianceReviewOutputSchema = z.object({
  isCompliant: z.boolean().describe('True if the document is compliant with governmental standards and requirements, false otherwise.'),
  summary: z.string().describe('A brief overall summary of the document review.'),
  issues: z.array(
    z.object({
      type: z.enum(['completeness', 'correctness', 'compliance']).describe('The type of issue (e.g., completeness, correctness, compliance).'),
      description: z.string().describe('A detailed description of the identified issue.'),
      suggestion: z.string().describe('A suggestion on how to resolve the issue.'),
    })
  ).describe('A list of specific issues found in the document, if any.'),
  recommendations: z.string().describe('General recommendations for improving the document or ensuring future compliance.'),
});
export type DocumentComplianceReviewOutput = z.infer<typeof DocumentComplianceReviewOutputSchema>;

export async function documentComplianceReview(input: DocumentComplianceReviewInput): Promise<DocumentComplianceReviewOutput> {
  return documentComplianceReviewFlow(input);
}

const documentComplianceReviewPrompt = ai.definePrompt({
  name: 'documentComplianceReviewPrompt',
  input: { schema: DocumentComplianceReviewInputSchema },
  output: { schema: DocumentComplianceReviewOutputSchema },
  prompt: `You are an expert governmental document reviewer for the Muneer الحكومية platform. Your task is to analyze an uploaded document and determine its completeness, correctness, and compliance with general governmental standards and the stated purpose.

Evaluate the document based on the following criteria:
1.  **Completeness**: Are all necessary sections, fields, and signatures present?
2.  **Correctness**: Is the information provided accurate and free from errors?
3.  **Compliance**: Does the document adhere to typical governmental regulations and requirements for its stated purpose?

Based on your analysis, provide a comprehensive review in JSON format, indicating whether the document is compliant, a summary, any specific issues found with type, description, and suggestions, and overall recommendations.

Document Purpose: {{{documentPurpose}}}
Document: {{media url=documentDataUri}}`,
});

const documentComplianceReviewFlow = ai.defineFlow(
  {
    name: 'documentComplianceReviewFlow',
    inputSchema: DocumentComplianceReviewInputSchema,
    outputSchema: DocumentComplianceReviewOutputSchema,
  },
  async (input) => {
    const { output } = await documentComplianceReviewPrompt(input);
    if (!output) {
      throw new Error('AI did not return a valid output for document compliance review.');
    }
    return output;
  }
);
