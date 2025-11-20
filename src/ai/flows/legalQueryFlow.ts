'use server';
/**
 * @fileOverview A legal query AI agent.
 *
 * - legalQuery - A function that handles the legal query process.
 */
import { ai } from '@/ai/genkit';
import { gemini15Flash } from '@genkit-ai/google-genai';
import { z } from 'zod';

const LegalQueryInputSchema = z.object({
  query: z.string().describe('The legal question to answer.'),
});

const LegalQueryOutputSchema = z.object({
  explanation: z
    .string()
    .describe('A detailed explanation of the legal topic in HTML format.'),
});

export async function legalQuery(
  query: string
): Promise<z.infer<typeof LegalQueryOutputSchema>> {
  return legalQueryFlow({ query });
}

const prompt = ai.definePrompt({
  name: 'legalQueryPrompt',
  input: { schema: LegalQueryInputSchema },
  output: { schema: LegalQueryOutputSchema },
  model: gemini15Flash,
  config: {
    maxOutputTokens: 2048,
    temperature: 0.3,
  },
  prompt: `You are an expert legal assistant named IntelGPT. Your role is to provide clear, accurate, and easy-to-understand explanations for legal questions.

The user has asked the following question: {{{query}}}

Please provide a detailed explanation in HTML format. Structure your response with the following sections:
- A main heading using <h3>.
- An introductory paragraph.
- A section with key points, presented as an unordered list (<ul>) with list items (<li>) containing <strong> tags for emphasis.
- A concluding paragraph.
- A disclaimer that this does not constitute legal advice.

Do not include <html> or <body> tags in your response.`,
});

const legalQueryFlow = ai.defineFlow(
  {
    name: 'legalQueryFlow',
    inputSchema: LegalQueryInputSchema,
    outputSchema: LegalQueryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
