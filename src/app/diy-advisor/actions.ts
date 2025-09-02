"use server";

import { aiDiyAdvisor, type AiDiyAdvisorOutput } from "@/ai/flows/ai-diy-advisor-flow";

export async function getDiyAdvice(taskDescription: string): Promise<AiDiyAdvisorOutput | { error: string }> {
  if (!taskDescription) {
    return { error: "Task description cannot be empty." };
  }
  
  try {
    const result = await aiDiyAdvisor(taskDescription);
    return result;
  } catch (error) {
    console.error("Error in AI DIY Advisor:", error);
    return { error: "Failed to get AI advice. Please try again later." };
  }
}
