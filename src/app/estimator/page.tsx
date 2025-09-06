"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Timer, IndianRupee, Bot, Check, BarChart } from "lucide-react";
import { getEstimate } from "./actions";
import type { AiEstimatorOutput } from "@/ai/flows/ai-estimator-flow";

export default function EstimatorPage() {
  const [taskDescription, setTaskDescription] = useState("");
  const [result, setResult] = useState<AiEstimatorOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    const response = await getEstimate(taskDescription);

    if ("error" in response) {
      setError(response.error);
    } else {
      setResult(response);
    }

    setIsLoading(false);
  };

  const getConfidenceBadgeVariant = (level?: "High" | "Medium" | "Low") => {
    switch (level) {
      case "High":
        return "default";
      case "Medium":
        return "secondary";
      case "Low":
        return "destructive";
      default:
        return "outline";
    }
  }

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <Bot className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-4xl font-bold mt-4">AI Cost & Time Estimator</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Describe the service you need, and our AI will provide a real-time estimate for the cost and duration of the job.
        </p>
      </div>

      <Card className="max-w-3xl mx-auto mt-8 shadow-lg">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Textarea
              placeholder="e.g., 'My air conditioner is not cooling properly and is making a strange noise.' or 'I need to get my entire 2BHK apartment deep cleaned.'"
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
              rows={4}
              className="text-base"
              disabled={isLoading}
            />
            <Button type="submit" className="w-full" disabled={isLoading || !taskDescription}>
              {isLoading ? 'Calculating...' : 'Get Estimate'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {error && <p className="text-center text-destructive mt-4">{error}</p>}

      {isLoading && (
        <div className="text-center mt-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground mt-2">Our AI is crunching the numbers...</p>
        </div>
      )}

      {result && (
        <Card className="max-w-3xl mx-auto mt-8 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl">
              <Check className="h-6 w-6 text-green-500" />
              AI Estimate
            </CardTitle>
            <CardDescription>
              This is an approximation. Actual costs and time may vary based on the professional and specific circumstances.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
              <div className="bg-secondary/50 p-4 rounded-lg">
                <IndianRupee className="h-8 w-8 mx-auto text-primary" />
                <h3 className="font-semibold text-lg mt-2">Estimated Cost</h3>
                <p className="text-2xl font-bold text-primary">{result.estimatedCost}</p>
              </div>
              <div className="bg-secondary/50 p-4 rounded-lg">
                <Timer className="h-8 w-8 mx-auto text-primary" />
                <h3 className="font-semibold text-lg mt-2">Estimated Time</h3>
                <p className="text-2xl font-bold text-primary">{result.estimatedTime}</p>
              </div>
            </div>

            <div>
                <h3 className="font-semibold text-lg flex items-center gap-2">
                    <BarChart className="h-5 w-5 text-primary" />
                    Estimate Breakdown
                </h3>
                <p className="text-muted-foreground mt-1">{result.breakdown}</p>
                 <div className="mt-2">
                    <Badge variant={getConfidenceBadgeVariant(result.confidenceLevel)}>
                        Confidence: {result.confidenceLevel}
                    </Badge>
                </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
