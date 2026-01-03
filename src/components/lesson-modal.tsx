'use client';

import { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useUser } from '@/context/user-context';
import type { Lesson } from '@/lib/types';
import { X, Check, Award, ArrowRight, PartyPopper } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface LessonModalProps {
  lesson: Lesson;
  onClose: () => void;
}

type AnswerStatus = 'unanswered' | 'correct' | 'incorrect';

export function LessonModal({ lesson, onClose }: LessonModalProps) {
  const { addXp, completeLesson } = useUser();
  const { toast } = useToast();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answerStatus, setAnswerStatus] = useState<AnswerStatus>('unanswered');
  const [shake, setShake] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  
  const currentQuestion = lesson.questions[currentQuestionIndex];
  const isLessonFinished = currentQuestionIndex >= lesson.questions.length;
  const progress = (currentQuestionIndex / lesson.questions.length) * 100;

  const handleAnswer = (answerIndex: number) => {
    if (answerStatus !== 'unanswered') return;

    setSelectedAnswer(answerIndex);
    if (answerIndex === currentQuestion.correctAnswer) {
      setAnswerStatus('correct');
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000); // Confetti for 3s
    } else {
      setAnswerStatus('incorrect');
      setShake(true);
      setTimeout(() => setShake(false), 500); // Shake for 0.5s
    }
  };

  const handleNext = () => {
    setAnswerStatus('unanswered');
    setSelectedAnswer(null);
    if (!isLessonFinished) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };
  
  const handleFinish = () => {
    addXp(lesson.xp);
    completeLesson(lesson.id);
    toast({
      title: 'Lesson Complete!',
      description: `You've earned ${lesson.xp} XP.`,
      action: <div className="p-2 rounded-full bg-accent text-accent-foreground"><Award className="h-5 w-5" /></div>
    });
    onClose();
  }

  const getButtonClass = (index: number) => {
    if (answerStatus === 'unanswered') {
      return 'bg-secondary hover:bg-secondary/80';
    }
    if (index === currentQuestion.correctAnswer) {
      return 'bg-green-500 hover:bg-green-600 text-white';
    }
    if (index === selectedAnswer) {
      return 'bg-destructive hover:bg-destructive/80 text-white';
    }
    return 'bg-secondary opacity-50';
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}
      <DialogContent className={`max-w-xl transition-transform duration-500 ${shake ? 'animate-shake' : ''}`}>
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <lesson.icon className="w-6 h-6 text-primary" />
            {lesson.title}
          </DialogTitle>
          <DialogDescription>
            Answer the questions to complete the lesson.
          </DialogDescription>
        </DialogHeader>
        
        <Progress value={progress} className="w-full mt-2" />

        <div className="my-6 min-h-[250px]">
          {isLessonFinished ? (
             <div className="text-center flex flex-col items-center justify-center h-full gap-4">
                <PartyPopper className="w-16 h-16 text-green-500" />
                <h3 className="text-2xl font-bold">Great job!</h3>
                <p className="text-muted-foreground">You've completed the lesson and earned {lesson.xp} XP!</p>
             </div>
          ) : (
            <div>
              <p className="text-lg font-semibold mb-4 text-center">
                {currentQuestion.text}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentQuestion.options.map((option, index) => (
                  <Button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className={`h-auto py-3 justify-start text-left whitespace-normal ${getButtonClass(index)}`}
                    disabled={answerStatus !== 'unanswered'}
                  >
                    <div className="flex items-center gap-3">
                      {answerStatus !== 'unanswered' && (
                        index === currentQuestion.correctAnswer ? <Check/> : <X/>
                      )}
                       <span>{option}</span>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          {isLessonFinished ? (
            <Button onClick={handleFinish} className="w-full">
                Finish & Claim XP
                <Award className="ml-2 h-4 w-4"/>
            </Button>
          ) : (
             <Button
                onClick={handleNext}
                disabled={answerStatus === 'unanswered'}
                className="w-full"
              >
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
