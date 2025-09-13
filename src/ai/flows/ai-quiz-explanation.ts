'use server';

/**
 * @fileOverview Explains why the AI recommends specific career paths based on quiz results.
 *
 * - aiQuizExplanation - A function that generates the explanation.
 * - AIQuizExplanationInput - The input type for the aiQuizExplanation function.
 * - AIQuizExplanationOutput - The return type for the aiQuizExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIQuizExplanationInputSchema = z.object({
  quizResults: z
    .string()
    .describe('The results from the career quiz, including interests and strengths.'),
  careerPaths: z.string().describe('The recommended career paths.'),
});
export type AIQuizExplanationInput = z.infer<typeof AIQuizExplanationInputSchema>;

const AIQuizExplanationOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'The AI explanation of why the specified career paths are recommended based on the quiz results.'
    ),
});
export type AIQuizExplanationOutput = z.infer<typeof AIQuizExplanationOutputSchema>;

export async function aiQuizExplanation(input: AIQuizExplanationInput): Promise<AIQuizExplanationOutput> {
  return aiQuizExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiQuizExplanationPrompt',
  input: {schema: AIQuizExplanationInputSchema},
  output: {schema: AIQuizExplanationOutputSchema},
  prompt: `You are a career advisor. Explain why these career paths are recommended based on the quiz results.\n\nQuiz Results: {{{quizResults}}}\n\nRecommended Career Paths: {{{careerPaths}}}\n\nExplanation: Based on your quiz results, which indicate strengths and interests in {{{quizResults}}}, the following career paths are recommended: {{{careerPaths}}}. These paths align with your identified interests and strengths. Here's a detailed explanation of why each career path is a good fit for you.\n`
});

const aiQuizExplanationFlow = ai.defineFlow(
  {
    name: 'aiQuizExplanationFlow',
    inputSchema: AIQuizExplanationInputSchema,
    outputSchema: AIQuizExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
