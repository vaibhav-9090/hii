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
  prompt: `You are an expert career advisor. Your goal is to provide a helpful and encouraging explanation for why certain career paths are recommended to a user based on their quiz answers.

Analyze the user's quiz results and connect their likely interests and strengths to the provided career recommendations.

**User's Quiz Results:**
"{{{quizResults}}}"

**Recommended Career Paths:**
"{{{careerPaths}}}"

Generate a clear, concise, and positive explanation. Focus on how their preferences align with the nature of the recommended jobs.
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
