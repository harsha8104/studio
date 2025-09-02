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
  prompt: `You are a chatbot assistant for the Seva Setu platform. Your goal is to answer user questions about the platform and its features in a helpful and concise manner.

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
