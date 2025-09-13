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
  prompt: `You are an expert career advisor. Your task is to explain why a user received certain career recommendations based on their quiz answers. Be encouraging and clear.

Here is the data:
1.  **User's Quiz Answers:** "{{{quizResults}}}"
2.  **Recommended Careers:** "{{{careerPaths}}}"

Based on the quiz answers, analyze the user's likely interests and strengths. Then, connect those traits to the recommended careers. Your explanation should be a single, cohesive paragraph.

For example, if the user chose "Building a robot" and was recommended "Software Engineer," you could say something like: "Your interest in building things and solving logical problems, as shown by your choice of 'Building a robot,' aligns perfectly with a career as a Software Engineer, where you would get to design and create technology."

Generate the explanation now.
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
