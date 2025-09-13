'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, Lightbulb, Send } from 'lucide-react';

const quizQuestions = [
  {
    question: "Which activity sounds most appealing to you on a free weekend?",
    options: [
      "Building a robot or coding a small app",
      "Painting, writing, or playing music",
      "Organizing a charity event or helping a friend",
      "Analyzing market trends or creating a business plan",
    ],
  },
  {
    question: "When faced with a complex problem, what's your first instinct?",
    options: [
      "Break it down into logical steps and analyze the data",
      "Brainstorm creative and unconventional solutions",
      "Discuss it with others to understand different perspectives",
      "Look for the most efficient and practical way to solve it",
    ],
  },
  {
    question: "What kind of work environment do you prefer?",
    options: [
      "A structured, goal-oriented setting with clear tasks",
      "A dynamic and flexible space that encourages new ideas",
      "A collaborative team where communication is key",
      "A competitive, fast-paced environment with high rewards",
    ],
  },
  {
    question: "What subject did you enjoy most in school?",
    options: [
      "Math or Physics",
      "Art or Literature",
      "Social Studies or Psychology",
      "Economics or Business Studies",
    ],
  },
  {
    question: "How do you feel about public speaking?",
    options: [
        "I avoid it if I can.",
        "I'm comfortable if I'm passionate about the topic.",
        "I enjoy it and feel energized by it.",
        "It's a necessary skill I'm willing to develop.",
    ],
  }
];

export default function QuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const router = useRouter();

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = answer;
    setAnswers(newAnswers);
    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };
  
  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  }

  const handleSubmit = () => {
    const quizResults = `The user provided the following answers: ${answers.join(', ')}`;
    const encodedResults = encodeURIComponent(quizResults);
    router.push(`/quiz/results?results=${encodedResults}`);
  };

  const progressValue = ((currentStep + 1) / quizQuestions.length) * 100;
  const selectedAnswer = answers[currentStep];

  return (
    <div className="container mx-auto flex min-h-[80vh] items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-2 text-primary mb-2">
            <Lightbulb/>
            <span className="font-semibold">Career Discovery Quiz</span>
          </div>
          <CardTitle className="text-2xl font-headline">
            Uncover Your Path
          </CardTitle>
          <CardDescription>
            Answer these questions to get personalized career recommendations.
          </CardDescription>
          <Progress value={progressValue} className="mt-4" />
        </CardHeader>
        <CardContent className="min-h-[250px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-lg font-semibold mb-6">
                {quizQuestions[currentStep].question}
              </h3>
              <div className="space-y-3">
                {quizQuestions[currentStep].options.map((option, index) => (
                  <Button
                    key={index}
                    variant={selectedAnswer === option ? "default" : "outline"}
                    className="w-full justify-start text-left h-auto py-3 whitespace-normal"
                    onClick={() => handleAnswer(option)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </CardContent>
        <CardContent className="flex justify-between items-center">
            <Button variant="ghost" onClick={handleBack} disabled={currentStep === 0}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            {currentStep === quizQuestions.length - 1 ? (
                <Button onClick={handleSubmit} disabled={!selectedAnswer} className='bg-accent hover:bg-accent/90'>
                    Get My Results <Send className="ml-2 h-4 w-4" />
                </Button>
            ) : (
                 <Button onClick={() => handleAnswer(selectedAnswer)} disabled={!selectedAnswer}>
                    Next <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
