'use client';
import { config } from 'dotenv';
config();

import '@/ai/flows/ai-book-mentor-initial-message.ts';
import '@/ai/flows/llm-based-book-mentor-responses.ts';
import '@/ai/flows/get-chapter-summary.ts';
