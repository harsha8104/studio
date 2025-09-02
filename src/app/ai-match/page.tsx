import { workers } from "@/lib/data";
import { type WorkerProfile } from "@/lib/types";
import { getAiMatch } from "./actions";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import WorkerCard from "@/components/worker-card";
import { Sparkles } from "lucide-react";

// This is a client component to handle form submission and state
"use client";

import { useState } from "react";
import type { AiMatchmakerOutput } from "@/ai/flows/ai-matchmaker-flow";

export default function AiMatchmakerPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<AiMatchmakerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);
    
    const response = await getAiMatch(jobDescription);
    
    if ("error" in response) {
      setError(response.error);
    } else {
      setResult(response);
    }
    
    setIsLoading(false);
  };

  const getWorkerById = (id: string): WorkerProfile | undefined => {
    return workers.find(w => w.id === id);
  }

  const bestMatchWorker = result?.bestMatch?.workerId ? getWorkerById(result.bestMatch.workerId) : null;
  const alternativeWorkers = result?.alternatives?.map(alt => ({
    worker: getWorkerById(alt.workerId),
    reason: alt.reason,
  })).filter(item => item.worker) || [];

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <Sparkles className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-4xl font-bold mt-4">AI Matchmaker</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Describe the job you need done, and our AI will find the best professional for you from our trusted network.
        </p>
      </div>

      <Card className="max-w-3xl mx-auto mt-8 shadow-lg">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Textarea
              placeholder="e.g., 'I have a leaky faucet under my kitchen sink and I need it fixed. It seems to be dripping constantly. I also think the pipe might be rusted.'"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={5}
              className="text-base"
              disabled={isLoading}
            />
            <Button type="submit" className="w-full" disabled={isLoading || !jobDescription}>
              {isLoading ? 'Analyzing...' : 'Find My Pro'}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      {error && <p className="text-center text-destructive mt-4">{error}</p>}

      {isLoading && (
        <div className="text-center mt-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="text-muted-foreground mt-2">Our AI is on the job...</p>
        </div>
      )}

      {result && bestMatchWorker && (
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-center mb-8">AI Recommendation</h2>
          
          <Card className="max-w-3xl mx-auto bg-primary/10 border-primary border-2 shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Sparkles className="text-primary"/> Best Match
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg bg-background p-4 rounded-md shadow-inner">
                <strong>Reason:</strong> {result.bestMatch.reason}
              </p>
              <WorkerCard worker={bestMatchWorker} />
            </CardContent>
          </Card>
          
          {alternativeWorkers.length > 0 && (
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-center mb-6">Good Alternatives</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {alternativeWorkers.map(({ worker, reason }) => (
                  worker ? (
                    <Card key={worker.id} className="flex flex-col">
                        <CardContent className="p-4 flex-1 flex flex-col">
                           <WorkerCard worker={worker} />
                           <p className="text-sm bg-secondary/70 p-3 rounded-md mt-4 text-secondary-foreground flex-grow">
                             <strong>AI Note:</strong> {reason}
                           </p>
                        </CardContent>
                    </Card>
                  ) : null
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
