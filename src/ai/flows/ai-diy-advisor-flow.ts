'use server';
/**
 * @fileOverview An AI agent that advises users on whether to DIY or hire a professional for a task.
 *
 * - aiDiyAdvisor - A function that advises users on whether to DIY or hire a professional for a task.
 * - AiDiyAdvisorInput - The input type for the aiDiyAdvisor function.
 * - AiDiyAdvisorOutput - The return type for the aiDiyAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiDiyAdvisorInputSchema = z.string().describe('The task the user needs done.');
export type AiDiyAdvisorInput = z.infer<typeof AiDiyAdvisorInputSchema>;

const AiDiyAdvisorOutputSchema = z.object({
  recommendation: z
    .enum(['DIY', 'Hire a Pro', 'DIY with Caution'])
    .describe('The recommendation on whether to DIY or hire a professional.'),
  reasoning: z.string().describe('The reasoning behind the recommendation.'),
  difficultyLevel: z.string().describe('The estimated difficulty level of the task.'),
  diySteps: z.string().describe('A high-level overview of DIY steps, if applicable.'),
  safetyWarnings: z.string().describe('Critical safety warnings for the task.'),
});
export type AiDiyAdvisorOutput = z.infer<typeof AiDiyAdvisorOutputSchema>;

export async function aiDiyAdvisor(input: AiDiyAdvisorInput): Promise<AiDiyAdvisorOutput> {
  return aiDiyAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiDiyAdvisorPrompt',
  input: {schema: AiDiyAdvisorInputSchema},
  output: {schema: AiDiyAdvisorOutputSchema},
  prompt: `You are a helpful AI assistant that advises users on whether to DIY or hire a professional for a task around their home.

  Here is the task the user needs done:
  {{input}}

  Provide a recommendation on whether to DIY or hire a professional, reasoning, difficulty level, DIY steps (if applicable), and safety warnings.

  Ensure that the output is structured according to the AiDiyAdvisorOutputSchema, providing clear and concise information for each field.  The recommendation should be one of 'DIY', 'Hire a Pro', or 'DIY with Caution'.
  `,
});

const aiDiyAdvisorFlow = ai.defineFlow(
  {
    name: 'aiDiyAdvisorFlow',
    inputSchema: AiDiyAdvisorInputSchema,
    outputSchema: AiDiyAdvisorOutputSchema,
  },
  async input => {
    const {output} = await prompt({input});
    return output!;
  }
);
