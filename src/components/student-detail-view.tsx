'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { STUDENTS, LESSONS, STUDENT_PERFORMANCE } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, User, Star, Trash2, MinusCircle, MessageSquareWarning } from 'lucide-react';

export function StudentDetailView({ studentId }: { studentId: string }) {
  const router = useRouter();
  const { toast } = useToast();
  const student = STUDENTS.find((s) => s.id === studentId);
  const performance = STUDENT_PERFORMANCE.filter((p) => p.studentId === studentId);
  const [xpToRemove, setXpToRemove] = useState(100);

  if (!student) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold">Student not found.</h2>
        <Button onClick={() => router.back()} variant="link">
          Go Back
        </Button>
      </div>
    );
  }

  const handleAction = (action: string) => {
    toast({
        title: `Action: ${action}`,
        description: `You have performed the "${action}" action on ${student.name}. This is a mock action.`,
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Button onClick={() => router.back()} variant="outline" size="sm">
          <ArrowLeft className="mr-2" />
          Back to Dashboard
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        <Card className="w-full sm:max-w-xs">
          <CardHeader className="text-center">
            <div className="mx-auto bg-muted rounded-full p-4 w-24 h-24 flex items-center justify-center border-4 border-background ring-2 ring-primary mb-2">
                <User className="w-12 h-12 text-primary" />
            </div>
            <CardTitle>{student.name}</CardTitle>
            <CardDescription>Level {student.level} - {student.xp.toLocaleString()} XP</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
              <h3 className="font-semibold text-center text-muted-foreground">Teacher Actions</h3>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="outline"><MessageSquareWarning/>Send Warning</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Send Warning to {student.name}?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will send a warning notification to the student. This is a mock action.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleAction('Send Warning')}>Confirm</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="outline"><MinusCircle/>Remove XP</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Remove XP from {student.name}</AlertDialogTitle>
                        <AlertDialogDescription>
                            Enter the amount of XP to remove. This may affect the student's level.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                     <div className="grid gap-2 my-4">
                        <Label htmlFor="xp-remove">XP Amount</Label>
                        <Input id="xp-remove" type="number" value={xpToRemove} onChange={e => setXpToRemove(Number(e.target.value))} />
                    </div>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleAction(`Remove ${xpToRemove} XP`)}>Confirm</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive"><Trash2/>Kick from Class</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will remove {student.name} from your class. They will lose access to assignments. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => handleAction('Kick Student')}>Confirm Kick</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>

        <div className="flex-1">
            <Card>
                <CardHeader>
                    <CardTitle>Assignment Performance</CardTitle>
                    <CardDescription>Review of completed lessons.</CardDescription>
                </CardHeader>
                <CardContent>
                   {performance.length === 0 ? (
                        <p className='text-center text-muted-foreground py-8'>This student hasn't completed any assignments yet.</p>
                   ) : (
                    <Accordion type="multiple" className="w-full">
                        {performance.map(p => {
                            const lesson = LESSONS.find(l => l.id === p.lessonId);
                            if (!lesson) return null;
                            
                            const correctAnswers = Object.entries(p.answers).filter(([qIdx, ans]) => lesson.questions[Number(qIdx)].correctAnswer === ans).length;
                            const totalQuestions = lesson.questions.length;

                            return (
                                <AccordionItem key={p.lessonId} value={p.lessonId}>
                                    <AccordionTrigger>
                                        <div className="flex justify-between w-full pr-4">
                                            <span>{lesson.title}</span>
                                            <span className={`font-semibold ${correctAnswers === totalQuestions ? 'text-green-600' : 'text-amber-600'}`}>
                                                {correctAnswers}/{totalQuestions} Correct
                                            </span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <ul className="space-y-4">
                                            {lesson.questions.map((q, qIndex) => {
                                                const studentAnswerIndex = p.answers[qIndex];
                                                const isCorrect = q.correctAnswer === studentAnswerIndex;
                                                return (
                                                    <li key={qIndex} className="p-3 bg-muted/50 rounded-md">
                                                        <p className="font-semibold">{q.text}</p>
                                                        <p className={`text-sm mt-1 ${isCorrect ? 'text-green-700' : 'text-destructive'}`}>
                                                            Student's answer: <span className="font-medium">{q.options[studentAnswerIndex]}</span>
                                                            {!isCorrect && <span className="font-medium"> (Correct: {q.options[q.correctAnswer]})</span>}
                                                        </p>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>
                            )
                        })}
                    </Accordion>
                   )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
