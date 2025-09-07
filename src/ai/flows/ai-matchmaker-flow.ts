'use server';
/**
 * @fileOverview An AI matchmaker flow that recommends the best service professional for a given task.
 *
 * - aiMatchmaker - A function that handles the AI matchmaker process.
 * - AiMatchmakerInput - The input type for the aiMatchmaker function.
 * - AiMatchmakerOutput - The return type for the aiMatchmaker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiMatchmakerInputSchema = z.object({
  jobDescription: z.string().describe('A description of the job that needs to be done.'),
  workerProfiles: z.array(z.object({
    id: z.string().describe('The unique identifier of the worker.'),
    bio: z.string().describe('A short biography of the worker.'),
    skills: z.array(z.string()).describe('A list of skills the worker possesses.'),
    specialties: z.array(z.string()).describe('A list of specialties the worker has.'),
    averageRating: z.number().describe('The average rating of the worker.'),
    totalReviews: z.number().describe('The total number of reviews the worker has received.'),
    verificationStatus: z.boolean().describe('Whether the worker is verified or not.'),
    licenses: z.array(z.string()).describe('A list of licenses the worker holds.'),
    portfolio: z.array(z.string()).describe('A list of URLs of images showcasing the worker\'s past projects.'),
    availability: z.string().describe('A string representing the worker\'s availability.'),
  })).describe('A list of worker profiles to choose from.'),
});

export type AiMatchmakerInput = z.infer<typeof AiMatchmakerInputSchema>;

const AiMatchmakerOutputSchema = z.object({
  bestMatch: z.object({
    workerId: z.string().describe('The ID of the best matching worker.'),
    reason: z.string().describe('The reason why this worker is the best match.'),
  }).describe('The best matching worker and the reason for the match.'),
  alternatives: z.array(z.object({
    workerId: z.string().describe('The ID of an alternative worker.'),
    reason: z.string().describe('The reason why this worker is a good alternative.'),
  })).describe('A list of alternative workers and their reasons.'),
});

export type AiMatchmakerOutput = z.infer<typeof AiMatchmakerOutputSchema>;

export async function aiMatchmaker(input: AiMatchmakerInput): Promise<AiMatchmakerOutput> {
  return aiMatchmakerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiMatchmakerPrompt',
  input: {schema: AiMatchmakerInputSchema},
  output: {schema: AiMatchmakerOutputSchema},
  prompt: `You are an expert AI matchmaker for the "Seva Setu" platform. Your goal is to connect users with the perfect service professional for their needs based on their job description and the available worker profiles.

Your task is to analyze the job description and the worker profiles and recommend the single best service professional for the task. You must also provide a concise and clear reason for your choice, highlighting why their skills, experience, or specialties make them the ideal candidate.

In addition, provide a list of up to two suitable alternative workers. For each alternative, briefly explain why they are also a good option.

Key factors to consider for a good match:
- **Direct Skill Match:** The worker's skills should directly relate to the job description.
- **Specialties:** A worker's specialties are a strong indicator of expertise.
- **Experience & Ratings:** High ratings and positive reviews are important, but skills are the primary factor.
- **Verification:** Verified professionals should be prioritized when possible.

Job Description:
"{{{jobDescription}}}"

Worker Profiles:
{{#each workerProfiles}}
- **ID: {{id}}**
  - Bio: {{bio}}
  - Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  - Specialties: {{#each specialties}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  - Rating: {{averageRating}} ({{totalReviews}} reviews)
  - Verified: {{#if verificationStatus}}Yes{{else}}No{{/if}}
  - Availability: {{availability}}
{{/each}}
`,
});

const aiMatchmakerFlow = ai.defineFlow(
  {
    name: 'aiMatchmakerFlow',
    inputSchema: AiMatchmakerInputSchema,
    outputSchema: AiMatchmakerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
