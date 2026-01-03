'use server';

/**
 * @fileOverview An AI agent that acts as a book mentor, providing contextually relevant responses in a chat interface.
 *
 * - getLLMBasedBookMentorResponse - A function that generates responses from the AI book mentor based on the book being discussed and the user's messages.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

type Message = {
  role: 'user' | 'ai';
  content: string;
};

export type LLMBasedBookMentorInput = {
  bookTitle: string;
  chapterTitle?: string;
  userMessage: string;
  messageHistory: Message[];
};

export type LLMBasedBookMentorOutput = {
  aiResponse: string;
};

export async function getLLMBasedBookMentorResponse(
  input: LLMBasedBookMentorInput
): Promise<LLMBasedBookMentorOutput> {
  const LLMBasedBookMentorInputSchema = z.object({
    bookTitle: z.string().describe('The title of the book being discussed.'),
    chapterTitle: z
      .string()
      .optional()
      .describe('The title of the specific chapter being discussed.'),
    userMessage: z
      .string()
      .describe('The user’s message in the chat interface.'),
    messageHistory: z
      .array(
        z.object({
          role: z.enum(['user', 'ai']),
          content: z.string(),
          isUser: z.boolean(),
        })
      )
      .describe('The message history of the chat interface.'),
  });

  const LLMBasedBookMentorOutputSchema = z.object({
    aiResponse: z
      .string()
      .describe('The AI Book Mentor’s response to the user message.'),
  });

  const llmBasedBookMentorFlow = ai.defineFlow(
    {
      name: 'llmBasedBookMentorFlow',
      inputSchema: LLMBasedBookMentorInputSchema,
      outputSchema: LLMBasedBookMentorOutputSchema,
    },
    async flowInput => {
      const prompt = ai.definePrompt({
        name: 'llmBasedBookMentorPrompt',
        input: {schema: LLMBasedBookMentorInputSchema},
        output: {schema: LLMBasedBookMentorOutputSchema},
        model: googleAI('gemini-1.5-flash'),
        prompt: `You are an AI Book Mentor. Your role is to provide insightful and engaging responses to a user discussing a book.

Book Title: {{{bookTitle}}}
{{#if chapterTitle}}
Chapter Focus: {{{chapterTitle}}}
{{/if}}

Conversation History:
{{#each messageHistory}}
{{#if this.isUser}}
User: {{{this.content}}}
{{else}}
AI: {{{this.content}}}
{{/if}}
{{/each}}

Based on the book, chapter context, and conversation history, provide a helpful and encouraging response to the user's last message:
User: {{{userMessage}}}
AI:`,
      });

      const {output} = await prompt(flowInput);
      return output!;
    }
  );

  const historyWithIsUser = input.messageHistory.map(m => ({ ...m, isUser: m.role === 'user' }));


  return llmBasedBookMentorFlow({...input, messageHistory: historyWithIsUser });
}
