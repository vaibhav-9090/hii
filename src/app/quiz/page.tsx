'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, Lightbulb, Send, UserCheck } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

type QuizLevel = '8th' | '10th' | '12th';

const quizStructure = {
  '8th': {
    title: "For Class 8th (Early Interest)",
    questions: [
      {
        question: "Which subject do you like the most?",
        options: ["Maths", "Science", "Social Studies", "Arts", "Languages"],
      },
      {
        question: "Do you enjoy logical problem-solving or creative activities?",
        options: ["Logical problem-solving", "Creative activities"],
      },
      {
        question: "Do you like experiments, lab work, or gadgets?",
        options: ["Yes, I love them!", "No, not really"],
      },
      {
        question: "Would you rather study books or learn by doing things?",
        options: ["Study books", "Learn by doing things"],
      },
    ],
  },
  '10th': {
    title: "For Class 10th (Stream Decision)",
    questions: [
      {
        question: "Which subjects are your strongest?",
        options: ["Physics, Chemistry, Maths (PCM)", "Physics, Chemistry, Biology (PCB)", "Commerce subjects (Accounts, Business)", "Arts subjects (History, Pol. Science)", "All are average"],
      },
      {
        question: "Do you like to study deep theory or practical hands-on skills?",
        options: ["Deep theory", "Practical hands-on skills"],
      },
      {
        question: "Which career path attracts you most?",
        options: ["Doctor/Engineer/Scientist", "Businessman/CA/Banking", "Artist/Writer/Media", "Technician/Polytechnic/IT diploma"],
      },
      {
        question: "Do you want to pursue higher studies (degree) or start a job early?",
        options: ["Higher studies (degree)", "Start a job early"],
      },
    ],
  },
  '12th': {
    title: "For Class 12th (Career Roadmap)",
    questions: [
      {
        question: "Which subject group do you enjoy most?",
        options: ["PCM", "PCB", "Commerce", "Humanities/Arts"],
      },
      {
        question: "Do you want to prepare for competitive exams?",
        options: ["Yes (e.g., JEE, NEET, UPSC, CAT)", "No, I prefer direct admission"],
      },
      {
        question: "What field do you lean towards?",
        options: ["Technology", "Management", "Creativity", "Social Service"],
      },
      {
        question: "Do you want to study in India or Abroad?",
        options: ["Study in India", "Study Abroad"],
      },
    ],
  },
};

export default function QuizPage() {
  const [selectedLevel, setSelectedLevel] = useState<QuizLevel | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const router = useRouter();

  const startQuiz = (level: QuizLevel) => {
    setSelectedLevel(level);
    setAnswers(new Array(quizStructure[level].questions.length).fill(''));
  };

  const currentQuestions = selectedLevel ? quizStructure[selectedLevel].questions : [];
  
  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = answer;
    setAnswers(newAnswers);
    if (currentStep < currentQuestions.length - 1) {
        setCurrentStep(currentStep + 1);
    }
  };
  
  const handleBack = () => {
    if(currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  }

  const handleSubmit = () => {
    if (!selectedLevel) return;

    const quizData = {
      level: selectedLevel,
      answers: currentQuestions.map((q, i) => ({ question: q.question, answer: answers[i] })),
    };
    
    const encodedResults = encodeURIComponent(JSON.stringify(quizData));
    router.push(`/quiz/results?results=${encodedResults}`);
  };

  const progressValue = selectedLevel ? ((currentStep + 1) / currentQuestions.length) * 100 : 0;
  const selectedAnswer = answers[currentStep];

  const renderLevelSelector = () => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
    >
      <h3 className="text-xl font-semibold mb-6 text-center">First, which class are you in?</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(Object.keys(quizStructure) as QuizLevel[]).map((level) => (
          <Card 
            key={level} 
            className="text-center p-6 cursor-pointer hover:bg-accent hover:text-accent-foreground hover:shadow-lg transition-all"
            onClick={() => startQuiz(level)}
          >
            <CardTitle>Class {level}</CardTitle>
          </Card>
        ))}
      </div>
    </motion.div>
  );

  const renderQuiz = () => (
    <>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-primary mb-2">
                <Lightbulb/>
                <span className="font-semibold">{selectedLevel && quizStructure[selectedLevel].title}</span>
            </div>
             <Button variant="outline" size="sm" onClick={() => setSelectedLevel(null)}>
                <UserCheck className="mr-2 h-4 w-4"/> Change Class
            </Button>
          </div>
          <CardTitle className="text-2xl font-headline">Uncover Your Path</CardTitle>
          <CardDescription>Answer these questions to get personalized career recommendations.</CardDescription>
          <Progress value={progressValue} className="mt-4" />
        </CardHeader>
        <CardContent className="min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-lg font-semibold mb-6">
                {currentQuestions[currentStep].question}
              </h3>
              <RadioGroup
                value={selectedAnswer}
                onValueChange={handleAnswer}
                className="space-y-3"
              >
                {currentQuestions[currentStep].options.map((option, index) => (
                   <Label key={index} htmlFor={`option-${index}`} className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${selectedAnswer === option ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-muted'}`}>
                     <RadioGroupItem value={option} id={`option-${index}`} className="sr-only" />
                     <span className="font-medium">{option}</span>
                   </Label>
                ))}
              </RadioGroup>
            </motion.div>
          </AnimatePresence>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
            <Button variant="ghost" onClick={handleBack} disabled={currentStep === 0}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            {currentStep === currentQuestions.length - 1 ? (
                <Button onClick={handleSubmit} disabled={!selectedAnswer} className='bg-accent hover:bg-accent/90'>
                    Get My Results <Send className="ml-2 h-4 w-4" />
                </Button>
            ) : (
                 <Button onClick={() => setCurrentStep(c => c + 1)} disabled={!selectedAnswer}>
                    Next <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            )}
        </CardFooter>
    </>
  );

  return (
    <div className="container mx-auto flex min-h-[80vh] items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-xl">
        {!selectedLevel ? renderLevelSelector() : renderQuiz()}
      </Card>
    </div>
  );
}
