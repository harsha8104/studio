"use server";

import { aiMatchmaker, type AiMatchmakerInput, type AiMatchmakerOutput } from "@/ai/flows/ai-matchmaker-flow";
import { workers } from "@/lib/data";

export async function getAiMatch(jobDescription: string): Promise<AiMatchmakerOutput | { error: string }> {
  if (!jobDescription) {
    return { error: "Job description cannot be empty." };
  }
  
  try {
    const input: AiMatchmakerInput = {
      jobDescription,
      workerProfiles: workers.map(w => ({
        id: w.id,
        bio: w.bio,
        skills: w.skills,
        specialties: w.specialties,
        averageRating: w.averageRating,
        totalReviews: w.totalReviews,
        verificationStatus: w.verificationStatus,
        licenses: w.licenses,
        portfolio: w.portfolio.map(p => p.url),
        availability: w.availability,
      })),
    };

    const result = await aiMatchmaker(input);
    return result;
  } catch (error) {
    console.error("Error in AI Matchmaker:", error);
    return { error: "Failed to get AI match. Please try again later." };
  }
}
