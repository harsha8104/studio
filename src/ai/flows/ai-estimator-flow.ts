'use server';
/**
 * @fileOverview An AI agent that estimates the cost and time for a given home service task.
 *
 * - aiEstimator - A function that provides cost and time estimates.
 * - AiEstimatorInput - The input type for the aiEstimator function.
 * - AiEstimatorOutput - The return type for the aiEstimator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiEstimatorInputSchema = z.string().describe('The task the user wants an estimate for.');
export type AiEstimatorInput = z.infer<typeof AiEstimatorInputSchema>;

const AiEstimatorOutputSchema = z.object({
  estimatedCost: z.string().describe('The estimated cost range for the task (e.g., "INR 700 - INR 1,000").'),
  estimatedTime: z.string().describe('The estimated time to complete the task (e.g., "approx. 2 hrs").'),
  confidenceLevel: z.enum(['High', 'Medium', 'Low']).describe('The confidence level of the estimate.'),
  breakdown: z.string().describe('A brief breakdown of the factors influencing the estimate.'),
});
export type AiEstimatorOutput = z.infer<typeof AiEstimatorOutputSchema>;

export async function aiEstimator(input: AiEstimatorInput): Promise<AiEstimatorOutput> {
  return aiEstimatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiEstimatorPrompt',
  input: {schema: AiEstimatorInputSchema},
  output: {schema: AiEstimatorOutputSchema},
  prompt: `You are an expert estimator for home services. Your task is to provide a cost and time estimate for a given job.

  The user is in India, so all cost estimates must be in Indian Rupees (INR), formatted like "INR 700 - INR 1,000".

  Analyze the following task:
  {{input}}

  Provide the estimated cost range, estimated time, a confidence level (High, Medium, or Low), and a brief breakdown of why you are giving that estimate. Base your estimates on typical market rates for home services in India.

  For example, for "Fixing kitchen sink leak", a good estimate would be:
  - estimatedCost: "INR 500 - INR 1,200"
  - estimatedTime: "1-2 hours"
  - confidenceLevel: "Medium"
  - breakdown: "Estimate depends on the complexity of the leak and whether any parts like the faucet or pipes need replacement."

  Ensure the output is structured according to the AiEstimatorOutputSchema.
  `,
});

const aiEstimatorFlow = ai.defineFlow(
  {
    name: 'aiEstimatorFlow',
    inputSchema: AiEstimatorInputSchema,
    outputSchema: AiEstimatorOutputSchema,
  },
  async input => {
    const {output} = await prompt({input});
    return output!;
  }
);
