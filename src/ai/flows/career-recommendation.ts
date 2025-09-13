'use server';

/**
 * @fileOverview Provides AI career recommendations based on quiz answers.
 *
 * - careerRecommendation - A function that returns career recommendations.
 * - CareerRecommendationInput - The input type for the careerRecommendation function.
 * - CareerRecommendationOutput - The return type for the careerRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerRecommendationInputSchema = z.object({
  quizResults: z.string().describe('The results from the career quiz, including interests and strengths.'),
});
export type CareerRecommendationInput = z.infer<typeof CareerRecommendationInputSchema>;

const CareerRecommendationOutputSchema = z.object({
    careerRecommendations: z.array(z.string()).describe('A list of 3-5 career recommendations based on the quiz results.'),
});
export type CareerRecommendationOutput = z.infer<typeof CareerRecommendationOutputSchema>;

export async function careerRecommendation(input: CareerRecommendationInput): Promise<CareerRecommendationOutput> {
  return careerRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerRecommendationPrompt',
  input: {schema: CareerRecommendationInputSchema},
  output: {schema: CareerRecommendationOutputSchema},
  prompt: `Based on the following quiz results, generate a list of 3-5 career recommendations.

Quiz Results:
"{{{quizResults}}}"

Provide only the list of career titles.`,
});

const careerRecommendationFlow = ai.defineFlow(
  {
    name: 'careerRecommendationFlow',
    inputSchema: CareerRecommendationInputSchema,
    outputSchema: CareerRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
