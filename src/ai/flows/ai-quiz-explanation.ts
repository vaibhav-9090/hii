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
  prompt: `You are a career advisor. Based on the following quiz results, explain why the recommended career paths are a good fit.

Quiz Results:
"{{{quizResults}}}"

Recommended Career Paths:
"{{{careerPaths}}}"

Provide a helpful and encouraging explanation that connects the user's answers to the recommended careers.
`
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
