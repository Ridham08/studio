'use client';

import { useUser } from '@/context/user-context';
import { LESSONS } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export function LessonsView() {
  const { addXp, xp } = useUser();
  
  // This is a mock implementation for demonstration.
  // In a real app, you'd track completion state for each lesson.
  const completedLessons = new Set<string>();
  if (xp > 50) completedLessons.add('l1');
  if (xp > 125) completedLessons.add('l2');
  if (xp > 225) completedLessons.add('l3');


  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {LESSONS.map((lesson) => {
        const isCompleted = completedLessons.has(lesson.id);
        return (
          <Card key={lesson.id} className="flex flex-col transform hover:-translate-y-1 transition-transform duration-200 ease-in-out">
            <CardHeader className="flex flex-row items-center gap-4">
              <lesson.icon className="w-10 h-10 text-secondary" />
              <div>
                <CardTitle>{lesson.title}</CardTitle>
                <CardDescription>{lesson.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-end">
                <div className="text-sm font-bold text-accent-foreground mb-4">
                    +{lesson.xp} XP
                </div>
              <Button onClick={() => addXp(lesson.xp)} disabled={isCompleted} className="w-full">
                {isCompleted ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Completed
                  </>
                ) : (
                  'Start Lesson'
                )}
              </Button>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
