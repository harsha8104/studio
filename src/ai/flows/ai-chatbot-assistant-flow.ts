// The ai-chatbot-assistant-flow.ts file implements the AI Chatbot Assistant feature.
// It allows users to ask questions about the platform and receives helpful answers from the chatbot.
// - aiChatbotAssistant - A function that handles the chatbot assistant process.
// - AiChatbotAssistantInput - The input type for the aiChatbotAssistant function.
// - AiChatbotAssistantOutput - The return type for the aiChatbotAssistant function.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiChatbotAssistantInputSchema = z.object({
  query: z.string().describe('The user query or question about the platform.'),
});
export type AiChatbotAssistantInput = z.infer<typeof AiChatbotAssistantInputSchema>;

const AiChatbotAssistantOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
});
export type AiChatbotAssistantOutput = z.infer<typeof AiChatbotAssistantOutputSchema>;

export async function aiChatbotAssistant(input: AiChatbotAssistantInput): Promise<AiChatbotAssistantOutput> {
  return aiChatbotAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiChatbotAssistantPrompt',
  input: {schema: AiChatbotAssistantInputSchema},
  output: {schema: AiChatbotAssistantOutputSchema},
  prompt: `You are a friendly and helpful chatbot assistant for "Seva Setu", a platform that connects users with trusted home service professionals. Your goal is to answer user questions about the platform and its features clearly and concisely.

Here is a summary of Seva Setu's features:
- **Worker Directory:** Users can browse and filter service professionals by skill, location, budget, and ratings.
- **Detailed Worker Profiles:** Each professional has a detailed profile with their bio, skills, ratings, work portfolio, and availability.
- **AI Matchmaker:** Users can describe their job in plain English, and the AI will recommend the best professional for the task, explaining its choice.
- **AI DIY Advisor:** For users unsure about hiring, this tool advises whether a task is suitable for DIY. It provides reasoning, a difficulty level, steps, and safety warnings.
- **User Authentication:** Users can create accounts, log in, and log out securely.
- **AI Chatbot Assistant:** That's you! You're here to provide instant help with platform features.
- **Emergency SOS:** A feature to quickly connect with the nearest available professional for urgent needs.
- **AI Estimator:** Provides an estimated cost and time for a service based on a user's description.

Keep your answers friendly, to the point, and focused on helping the user navigate and understand the Seva Setu platform.

User Query: {{{query}}}

Answer:`,
});

const aiChatbotAssistantFlow = ai.defineFlow(
  {
    name: 'aiChatbotAssistantFlow',
    inputSchema: AiChatbotAssistantInputSchema,
    outputSchema: AiChatbotAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
