'use server';

/**
 * @fileOverview An AI agent that acts as a book mentor, providing contextually relevant responses in a chat interface.
 *
 * - getLLMBasedBookMentorResponse - A function that generates responses from the AI book mentor based on the book being discussed and the user's messages.
 * - LLMBasedBookMentorInput - The input type for the getLLMBasedBookMentorResponse function.
 * - LLMBasedBookMentorOutput - The return type for the getLLMBasedBookMentorResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const LLMBasedBookMentorInputSchema = z.object({
  bookTitle: z.string().describe('The title of the book being discussed.'),
  userMessage: z.string().describe('The user’s message in the chat interface.'),
  messageHistory: z.array(z.object({
    role: z.enum(['user', 'ai']),
    content: z.string(),
  })).describe('The message history of the chat interface.'),
});
export type LLMBasedBookMentorInput = z.infer<typeof LLMBasedBookMentorInputSchema>;

const LLMBasedBookMentorOutputSchema = z.object({
  aiResponse: z.string().describe('The AI Book Mentor’s response to the user message.'),
});
export type LLMBasedBookMentorOutput = z.infer<typeof LLMBasedBookMentorOutputSchema>;

export async function getLLMBasedBookMentorResponse(input: LLMBasedBookMentorInput): Promise<LLMBasedBookMentorOutput> {
  return llmBasedBookMentorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'llmBasedBookMentorPrompt',
  input: {schema: LLMBasedBookMentorInputSchema},
  output: {schema: LLMBasedBookMentorOutputSchema},
  model: googleAI('gemini-1.5-flash'),
  prompt: `You are an AI Book Mentor, designed to provide insightful and engaging responses in a chat interface with a user who is discussing a specific book.
  The book being discussed is: {{{bookTitle}}}.
  
  Here is the current message history of the conversation:
  {{#each messageHistory}}
  {{#if (eq this.role "user")}}User: {{this.content}}{{/if}}
  {{#if (eq this.role "ai")}}AI: {{this.content}}{{/if}}
  {{/each}}

  Based on the book title and the conversation history, respond to the user message: {{{userMessage}}}.
  Your response should be contextually relevant, helpful, and encouraging, as if you are a mentor guiding the user through the book.
  Consider offering insights, asking thought-provoking questions, or suggesting further exploration of specific topics or chapters in the book.
  Keep the responses concise and engaging.
  `,
});

const llmBasedBookMentorFlow = ai.defineFlow(
  {
    name: 'llmBasedBookMentorFlow',
    inputSchema: LLMBasedBookMentorInputSchema,
    outputSchema: LLMBasedBookMentorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
