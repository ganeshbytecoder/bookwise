'use server';

import {
  getLLMBasedBookMentorResponse,
  type LLMBasedBookMentorInput,
} from '@/ai/flows/llm-based-book-mentor-responses';
import { getChapterSummary, type ChapterSummaryInput } from '@/ai/flows/get-chapter-summary';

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

export async function getChapterSummaryAction(input: ChapterSummaryInput) {
  try {
    const response = await getChapterSummary(input);
    return response;
  } catch (error) {
    console.error('Error in getChapterSummaryAction:', error);
    throw new Error('Failed to get chapter summary from AI.');
  }
}
