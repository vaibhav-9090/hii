'use server';

/**
 * @fileOverview Provides AI chatbot assistance for career, course, and college-related questions.
 *
 * - careerChatbotAssistance - A function that handles user questions and provides relevant answers.
 * - CareerChatbotAssistanceInput - The input type for the careerChatbotAssistance function.
 * - CareerChatbotAssistanceOutput - The return type for the careerChatbotAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerChatbotAssistanceInputSchema = z.object({
  query: z.string().describe('The user query about careers, courses, or colleges.'),
});
export type CareerChatbotAssistanceInput = z.infer<typeof CareerChatbotAssistanceInputSchema>;

const CareerChatbotAssistanceOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer to the user query.'),
});
export type CareerChatbotAssistanceOutput = z.infer<typeof CareerChatbotAssistanceOutputSchema>;

export async function careerChatbotAssistance(input: CareerChatbotAssistanceInput): Promise<CareerChatbotAssistanceOutput> {
  return careerChatbotAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerChatbotAssistancePrompt',
  input: {schema: CareerChatbotAssistanceInputSchema},
  output: {schema: CareerChatbotAssistanceOutputSchema},
  prompt: `You are a helpful AI chatbot assistant providing information about careers, courses, and colleges.
  Use the following user query to generate a comprehensive and informative answer.
  Query: {{{query}}}
  `,
});

const careerChatbotAssistanceFlow = ai.defineFlow(
  {
    name: 'careerChatbotAssistanceFlow',
    inputSchema: CareerChatbotAssistanceInputSchema,
    outputSchema: CareerChatbotAssistanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

