'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { careerRecommendation } from '@/ai/flows/career-recommendation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Lightbulb, Loader, ServerCrash, Route, Milestone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface QuizData {
    level: string;
    answers: { question: string, answer: string }[];
}

interface Recommendation {
    recommendation: string;
    reason: string;
    roadmap: { step: string; description: string; }[];
}

function ResultsDisplay() {
  const searchParams = useSearchParams();
  const resultsParam = searchParams.get('results');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  useEffect(() => {
    const getRecommendations = async () => {
      if (!resultsParam) {
        setError("No quiz results found. Please take the quiz again.");
        setLoading(false);
        return;
      }

      try {
        const decodedResults: QuizData = JSON.parse(decodeURIComponent(resultsParam));
        const output = await careerRecommendation({ quizResults: decodedResults });
        setRecommendations(output.careerRecommendations);
      } catch (e) {
        console.error(e);
        setError("We couldn't generate your personalized analysis at this time. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    
    getRecommendations();
  }, [resultsParam]);

  if (loading) {
    return <ExplanationSkeleton />;
  }

  if (error) {
    return (
        <Alert variant="destructive">
          <ServerCrash className="h-4 w-4" />
          <AlertTitle>AI Service Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
    );
  }

  return (
    <div className="space-y-8">
      {recommendations.map((rec, index) => (
        <Card key={index} className="bg-secondary/30 border-2 border-primary/20">
          <CardHeader>
            <Badge variant="default" className="w-fit mb-2">{rec.recommendation}</Badge>
            <CardTitle className="text-2xl font-bold font-headline">{rec.recommendation}</CardTitle>
             <CardDescription className="!mt-4 prose prose-lg dark:prose-invert max-w-none">
                <p className="font-semibold text-foreground">Why this is good for you:</p>
                <p>{rec.reason}</p>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <h3 className="text-xl font-bold font-headline mb-4 flex items-center gap-2"><Route/> Your Roadmap</h3>
            <div className="relative space-y-6 pl-6 before:absolute before:inset-y-0 before:left-2 before:w-0.5 before:bg-border">
                {rec.roadmap.map((item, stepIndex) => (
                    <div key={stepIndex} className="relative">
                         <div className="absolute -left-8 top-1 h-4 w-4 rounded-full bg-primary ring-4 ring-background" />
                         <p className="font-bold text-primary">{item.step}</p>
                         <p className="text-muted-foreground">{item.description}</p>
                    </div>
                ))}
            </div>
            {rec.recommendation.toLowerCase().includes('engineer') &&
                <Link href="/pathways/software-engineer" className="mt-6 inline-block">
                    <Button>Explore Pathway</Button>
                </Link>
            }
          </CardContent>
        </Card>
      ))}
    </div>
  );
}


function ExplanationSkeleton() {
    return (
        <div>
            <div className="space-y-3 p-6 bg-secondary/30 rounded-lg border mb-8">
                <div className="h-8 bg-muted rounded w-1/3 animate-pulse"></div>
                <div className="h-4 bg-muted rounded w-full animate-pulse mt-4"></div>
                <div className="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
            </div>
             <div className="space-y-3 p-6 bg-secondary/30 rounded-lg border mb-8">
                <div className="h-6 bg-muted rounded w-1/2 animate-pulse mb-4"></div>
                <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
            </div>
        </div>
    )
}

export default function ResultsPageWrapper() {
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <BrainCircuit className="mx-auto h-16 w-16 text-primary" />
        <h1 className="text-4xl font-bold font-headline mt-4">Your Career Analysis</h1>
        <p className="mt-2 text-lg text-muted-foreground">Here's what our AI thinks based on your answers.</p>
      </header>

      <div className="w-full max-w-4xl mx-auto">
        <Suspense fallback={<ExplanationSkeleton />}>
          <ResultsDisplay />
        </Suspense>
        <div className="flex justify-center mt-8">
            <Link href="/quiz">
                <Button variant="ghost">Take the Quiz Again</Button>
            </Link>
        </div>
      </div>
    </div>
  );
}
