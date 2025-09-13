import { Suspense } from 'react';
import { aiQuizExplanation } from '@/ai/flows/ai-quiz-explanation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Lightbulb, Loader, ServerCrash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

// Mock career paths based on a simple logic
function getRecommendedCareers(results: string): string[] {
    if (results.includes("Building a robot") || results.includes("Math or Physics")) {
        return ["Software Engineer", "Data Scientist", "Mechanical Engineer"];
    }
    if (results.includes("Painting, writing") || results.includes("Art or Literature")) {
        return ["Graphic Designer", "Content Writer", "UX/UI Designer"];
    }
    if (results.includes("Organizing a charity event") || results.includes("Social Studies")) {
        return ["Social Worker", "HR Manager", "Teacher"];
    }
    if (results.includes("Analyzing market trends") || results.includes("Economics")) {
        return ["Financial Analyst", "Marketing Manager", "Product Manager"];
    }
    return ["Career Counselor", "Project Manager"];
}

async function Explanation({ quizResults }: { quizResults: string }) {
  const recommendedCareers = getRecommendedCareers(quizResults);
  
  try {
    const { explanation } = await aiQuizExplanation({
      quizResults: quizResults,
      careerPaths: recommendedCareers.join(', '),
    });
    
    return (
        <>
            <div className="prose prose-lg dark:prose-invert max-w-none mb-8 p-6 bg-secondary/30 rounded-lg border">
                <p>{explanation}</p>
            </div>
            
            <h3 className="text-2xl font-bold font-headline mb-4">Recommended Career Paths</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendedCareers.map(career => (
                <Card key={career} className="hover:bg-secondary/50 transition-colors">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">{career}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Link href={`/pathways/${career.toLowerCase().replace(/ /g, '-')}`}>
                      <Button variant="outline" className="w-full">Explore Path</Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
        </>
    );

  } catch (error) {
    console.error(error);
    return (
      <Card className="bg-destructive/10 border-destructive">
          <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive"><ServerCrash/> AI Service Error</CardTitle>
              <CardDescription className="text-destructive/80">We couldn't generate your personalized explanation at this time. Please try again later.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">In the meantime, here are some general recommendations based on your answers:</p>
            <div className="mt-4 flex flex-wrap gap-2">
                {recommendedCareers.map(career => <Badge key={career} variant="destructive">{career}</Badge>)}
            </div>
          </CardContent>
      </Card>
    );
  }
}

function ExplanationSkeleton() {
    return (
        <div>
            <div className="space-y-3 p-6 bg-secondary/30 rounded-lg border mb-8">
                <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                <div className="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
                <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                 <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
            </div>
            <h3 className="text-2xl font-bold font-headline mb-4">Recommended Career Paths</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(3)].map((_, i) => (
                    <Card key={i}>
                        <CardHeader><div className="h-6 w-3/4 bg-muted rounded animate-pulse"></div></CardHeader>
                        <CardContent><div className="h-10 w-full bg-muted rounded animate-pulse"></div></CardContent>
                    </Card>
                ))}
             </div>
        </div>
    )
}

export default function ResultsPage({ searchParams }: { searchParams: { results?: string } }) {
  const quizResults = searchParams.results || "No results provided.";
  
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <BrainCircuit className="mx-auto h-16 w-16 text-primary" />
        <h1 className="text-4xl font-bold font-headline mt-4">Your Career Analysis</h1>
        <p className="mt-2 text-lg text-muted-foreground">Here's what our AI thinks based on your answers.</p>
      </header>

      <Card className="w-full max-w-4xl mx-auto shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Lightbulb /> AI-Powered Explanation</CardTitle>
          <CardDescription>This explanation connects your personality traits and interests from the quiz to potential career fields.</CardDescription>
        </CardHeader>
        <CardContent>
            <Suspense fallback={<ExplanationSkeleton />}>
                <Explanation quizResults={quizResults} />
            </Suspense>
        </CardContent>
        <CardContent>
            <div className="flex justify-center mt-8">
                <Link href="/quiz">
                    <Button variant="ghost">Take the Quiz Again</Button>
                </Link>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
