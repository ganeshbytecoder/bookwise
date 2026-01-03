'use server';

/**
 * @fileOverview An AI agent that acts as a book mentor, providing contextually relevant responses in a chat interface.
 *
 * - getLLMBasedBookMentorResponse - A function that generates responses from the AI book mentor based on the book being discussed and the user's messages.
 */
import {generate} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'zod';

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

function buildPrompt(input: LLMBasedBookMentorInput): string {
  let prompt = `You are an AI Book Mentor. Your role is to provide insightful and engaging responses to a user discussing a book.

Book Title: ${input.bookTitle}`;

  if (input.chapterTitle) {
    prompt += `
Chapter Focus: ${input.chapterTitle}`;
  }

  prompt += '\n\nConversation History:\n';

  input.messageHistory.forEach(message => {
    if (message.role === 'user') {
      prompt += `User: ${message.content}\n`;
    } else {
      prompt += `AI: ${message.content}\n`;
    }
  });

  prompt += `
Based on the book, chapter context, and conversation history, provide a helpful and encouraging response to the user's last message:
User: ${input.userMessage}
AI:`;

  return prompt;
}

export async function getLLMBasedBookMentorResponse(
  input: LLMBasedBookMentorInput
): Promise<LLMBasedBookMentorOutput> {
  const promptText = buildPrompt(input);

  const {text} = await generate({
    model: googleAI('gemini-1.5-flash'),
    prompt: promptText,
    output: {
      schema: z.string(),
    },
  });

  return {aiResponse: text};
}
