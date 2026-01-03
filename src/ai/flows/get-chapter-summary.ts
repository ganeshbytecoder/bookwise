'use server';

/**
 * @fileOverview A Genkit flow to generate a summary for a book chapter.
 *
 * - getChapterSummary - A function that generates a chapter summary.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export type ChapterSummaryInput = {
  bookTitle: string;
  chapterTitle: string;
};

export type ChapterSummaryOutput = {
  summary: string;
};

export async function getChapterSummary(
  input: ChapterSummaryInput
): Promise<ChapterSummaryOutput> {
  const ChapterSummaryInputSchema = z.object({
    bookTitle: z.string().describe('The title of the book.'),
    chapterTitle: z.string().describe('The title of the chapter.'),
  });

  const ChapterSummaryOutputSchema = z.object({
    summary: z
      .string()
      .describe('A concise summary of the specified book chapter.'),
  });

  const prompt = ai.definePrompt({
    name: 'chapterSummaryPrompt',
    input: {schema: ChapterSummaryInputSchema},
    output: {schema: ChapterSummaryOutputSchema},
    model: googleAI('gemini-1.5-flash'),
    prompt: `Generate a concise summary for the chapter titled "{{{chapterTitle}}}" from the book "{{{bookTitle}}}". Focus on the main points and key arguments presented in the chapter.`,
  });

  const chapterSummaryFlow = ai.defineFlow(
    {
      name: 'chapterSummaryFlow',
      inputSchema: ChapterSummaryInputSchema,
      outputSchema: ChapterSummaryOutputSchema,
    },
    async flowInput => {
      const {output} = await prompt(flowInput);
      return output!;
    }
  );

  return chapterSummaryFlow(input);
}
