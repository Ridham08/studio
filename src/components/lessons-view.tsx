'use client';

import { useUser } from '@/context/user-context';
import { LESSONS } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, School } from 'lucide-react';
import Link from 'next/link';

export function LessonsView() {
  const { completedLessons } = useUser();

  return (
    <>
      <div className="mb-8 flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold font-headline tracking-tight text-primary">Welcome to VestEd!</h2>
        <p className="text-lg text-muted-foreground max-w-md">
          Complete lessons to earn XP, level up, and unlock cool new items for your character!
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {LESSONS.map((lesson) => {
          const isCompleted = completedLessons.has(lesson.id);
          return (
            <Card key={lesson.id} className="flex flex-col transform hover:-translate-y-1 transition-transform duration-200 ease-in-out">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className='p-3 rounded-lg bg-accent/20 text-accent-foreground'>
                   <lesson.icon className="w-8 h-8" />
                </div>
                <div>
                  <CardTitle>{lesson.title}</CardTitle>
                  <CardDescription>{lesson.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-end">
                <div className="text-sm font-bold text-accent-foreground mb-4">
                  +{lesson.xp} XP
                </div>
                <Button asChild disabled={isCompleted} className="w-full">
                    <Link href={`/?lesson=${lesson.id}`}>
                        {isCompleted ? (
                            <>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Completed
                            </>
                        ) : (
                            <>
                            <School className="w-4 h-4 mr-2" />
                            Start Lesson
                            </>
                        )}
                    </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
}
