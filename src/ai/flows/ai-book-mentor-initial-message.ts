'use server';

/**
 * @fileOverview This file defines the Genkit flow for generating the AI Book Mentor's initial message in the chat screen.
 *
 * - `generateInitialMessage`:  A function that generates the initial message for the AI Book Mentor.
 * - `AiBookMentorInitialMessageInput`: The input type for the `generateInitialMessage` function, including the book title.
 * - `AiBookMentorInitialMessageOutput`: The output type for the `generateInitialMessage` function, which is the AI's initial message.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const AiBookMentorInitialMessageInputSchema = z.object({
  bookTitle: z.string().describe('The title of the book being discussed.'),
});
export type AiBookMentorInitialMessageInput = z.infer<typeof AiBookMentorInitialMessageInputSchema>;

const AiBookMentorInitialMessageOutputSchema = z.object({
  initialMessage: z.string().describe('The AI Book Mentor\u2019s initial message.'),
});
export type AiBookMentorInitialMessageOutput = z.infer<typeof AiBookMentorInitialMessageOutputSchema>;

export async function generateInitialMessage(input: AiBookMentorInitialMessageInput): Promise<AiBookMentorInitialMessageOutput> {
  return aiBookMentorInitialMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiBookMentorInitialMessagePrompt',
  input: {schema: AiBookMentorInitialMessageInputSchema},
  output: {schema: AiBookMentorInitialMessageOutputSchema},
  model: googleAI('gemini-1.5-flash'),
  prompt: `You are an AI Book Mentor, designed to help users discuss and understand books. When a user opens a chat screen for a book, proactively send an initial message suggesting discussion topics like the author's main thesis or specific chapters to guide the conversation. The book being discussed is titled \"{{{bookTitle}}}\".\n\nCompose an initial message to the user, suggesting discussion topics related to the book.`,
});

const aiBookMentorInitialMessageFlow = ai.defineFlow(
  {
    name: 'aiBookMentorInitialMessageFlow',
    inputSchema: AiBookMentorInitialMessageInputSchema,
    outputSchema: AiBookMentorInitialMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
