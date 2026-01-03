'use server';

import {
  getLLMBasedBookMentorResponse,
  type LLMBasedBookMentorInput,
} from '@/ai/flows/llm-based-book-mentor-responses';

export async function sendMessageAction(input: LLMBasedBookMentorInput) {
  try {
    const response = await getLLMBasedBookMentorResponse(input);
    return response;
  } catch (error) {
    console.error('Error in sendMessageAction:', error);
    // Re-throw the error to be handled by the client-side catch block
    throw new Error('Failed to get a response from the AI mentor.');
  }
}
