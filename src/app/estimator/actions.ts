"use server";

import { aiEstimator, type AiEstimatorOutput } from "@/ai/flows/ai-estimator-flow";

export async function getEstimate(taskDescription: string): Promise<AiEstimatorOutput | { error: string }> {
  if (!taskDescription) {
    return { error: "Task description cannot be empty." };
  }
  
  try {
    const result = await aiEstimator(taskDescription);
    return result;
  } catch (error) {
    console.error("Error in AI Estimator:", error);
    return { error: "Failed to get AI estimate. Please try again later." };
  }
}
