import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Wrench, ShieldAlert, CheckCircle, AlertTriangle, HelpCircle } from "lucide-react";
import { getDiyAdvice } from "./actions";
import { Badge } from "@/components/ui/badge";

// This is a client component to handle form submission and state
"use client";

import { useState } from "react";
import type { AiDiyAdvisorOutput } from "@/ai/flows/ai-diy-advisor-flow";

export default function DiyAdvisorPage() {
  const [taskDescription, setTaskDescription] = useState("");
  const [result, setResult] = useState<AiDiyAdvisorOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);
    
    const response = await getDiyAdvice(taskDescription);
    
    if ("error" in response) {
      setError(response.error);
    } else {
      setResult(response);
    }
    
    setIsLoading(false);
  };
  
  const getRecommendationIcon = (recommendation?: string) => {
    switch (recommendation) {
        case 'DIY':
            return <CheckCircle className="h-6 w-6 text-green-500" />;
        case 'Hire a Pro':
            return <AlertTriangle className="h-6 w-6 text-red-500" />;
        case 'DIY with Caution':
            return <HelpCircle className="h-6 w-6 text-yellow-500" />;
        default:
            return <Lightbulb className="h-6 w-6 text-primary" />;
    }
  };

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <Lightbulb className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-4xl font-bold mt-4">AI DIY Advisor</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Unsure whether to tackle a job yourself? Describe the task, and our AI will provide a clear recommendation, steps, and safety warnings.
        </p>
      </div>
      
      <Card className="max-w-3xl mx-auto mt-8 shadow-lg">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Textarea
              placeholder="e.g., 'I want to replace a light fixture in my living room.' or 'My toilet is constantly running.'"
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
              rows={4}
              className="text-base"
              disabled={isLoading}
            />
            <Button type="submit" className="w-full" disabled={isLoading || !taskDescription}>
              {isLoading ? 'Thinking...' : 'Advise Me'}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      {error && <p className="text-center text-destructive mt-4">{error}</p>}
      
      {isLoading && (
        <div className="text-center mt-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="text-muted-foreground mt-2">Consulting with the experts...</p>
        </div>
      )}

      {result && (
        <Card className="max-w-3xl mx-auto mt-8 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl">
              {getRecommendationIcon(result.recommendation)}
              AI Recommendation: {result.recommendation}
            </CardTitle>
            <CardDescription>
              Difficulty Level: <Badge variant="outline">{result.difficultyLevel}</Badge>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg">Reasoning:</h3>
              <p className="text-muted-foreground">{result.reasoning}</p>
            </div>

            {result.recommendation !== 'Hire a Pro' && result.diySteps && (
              <div>
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-primary" />
                  DIY Steps Overview:
                </h3>
                <div className="text-muted-foreground prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: result.diySteps.replace(/\n/g, '<br />') }} />
              </div>
            )}

            {result.safetyWarnings && (
              <div className="bg-destructive/10 p-4 rounded-lg border-l-4 border-destructive">
                <h3 className="font-semibold text-lg text-destructive flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5" />
                  Critical Safety Warnings:
                </h3>
                <p className="text-destructive/90">{result.safetyWarnings}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
