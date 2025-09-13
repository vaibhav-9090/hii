'use server';

/**
 * @fileOverview Provides AI career recommendations and a roadmap based on quiz answers.
 *
 * - careerRecommendation - A function that returns career recommendations.
 * - CareerRecommendationInput - The input type for the careerRecommendation function.
 * - CareerRecommendationOutput - The return type for the careerRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerRecommendationInputSchema = z.object({
  quizResults: z.object({
      level: z.string().describe("The student's class level (e.g., 8th, 10th, 12th)."),
      answers: z.array(z.object({
          question: z.string(),
          answer: z.string(),
      })).describe("The student's answers to the quiz questions.")
  }),
});
export type CareerRecommendationInput = z.infer<typeof CareerRecommendationInputSchema>;

const CareerRecommendationOutputSchema = z.object({
    careerRecommendations: z.array(z.object({
        recommendation: z.string().describe("The suggested stream, course, or career path. E.g., 'Science (PCM)', 'BBA', 'Software Engineer'."),
        reason: z.string().describe("A paragraph explaining why this recommendation is a good fit for the student based on their quiz answers."),
        roadmap: z.array(z.object({
            step: z.string().describe("A concise title for the step, e.g., 'Choose Science in 11th' or 'Prepare for JEE'."),
            description: z.string().describe("A short description of what to do in this step of the roadmap."),
        })).describe("A list of 2-4 steps for the student to follow as their career roadmap."),
    })).describe('A list of 1-2 career recommendations with rationale and a roadmap, based on the quiz results.'),
});
export type CareerRecommendationOutput = z.infer<typeof CareerRecommendationOutputSchema>;

export async function careerRecommendation(input: CareerRecommendationInput): Promise<CareerRecommendationOutput> {
  return careerRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerRecommendationPrompt',
  input: {schema: CareerRecommendationInputSchema},
  output: {schema: CareerRecommendationOutputSchema},
  prompt: `You are an expert career counselor for students in India. Your task is to provide a clear, encouraging, and actionable career recommendation and roadmap based on a student's quiz answers.

The student is in class: {{{quizResults.level}}}

Their answers are:
{{#each quizResults.answers}}
- Question: "{{this.question}}"
- Answer: "{{this.answer}}"
{{/each}}

Based on these answers, please generate 1 or 2 recommendations. For each recommendation:
1.  **Recommendation**: State the recommended stream (for class 10th), UG course (for class 12th), or focus area (for class 8th).
2.  **Reason**: Write a paragraph explaining *why* this is a good choice for them, directly connecting their answers to the recommendation.
3.  **Roadmap**: Provide a simple, step-by-step roadmap with 2-4 clear, actionable steps.

Example for a 10th-grade student who likes Maths & gadgets:
- Recommendation: Science (PCM)
- Reason: "Your interest in gadgets and strong performance in Maths suggest you have a knack for technology and problem-solving. The Science (PCM) stream will build a strong foundation in these areas, opening doors to exciting careers like engineering or robotics where you can turn your passion into a profession."
- Roadmap:
    - Step 1: Choose the Science stream with Physics, Chemistry, and Maths in Class 11th.
    - Step 2: Focus on building a strong conceptual understanding, especially in Maths and Physics.
    - Step 3: Consider preparing for entrance exams like JEE for top engineering colleges.

Generate the output now based on the student's data provided.
`,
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
