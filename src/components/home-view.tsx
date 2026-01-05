'use client';

import { useUser } from '@/context/user-context';
import { ASSIGNMENTS, LESSONS } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Flame, Star, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';
import { formatDistanceToNow, parseISO } from 'date-fns';

export function HomeView() {
  const { level, streak, bestStreak, completedLessons } = useUser();

  return (
    <div className="flex flex-col gap-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-headline tracking-tight text-primary">
          Welcome back!
        </h1>
        <p className="text-muted-foreground mt-2">
          Ready to level up your financial knowledge?
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="bg-secondary/30">
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Level</CardTitle>
            <Star className="w-5 h-5 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-extrabold">{level}</div>
          </CardContent>
        </Card>
        <Card className="bg-secondary/30">
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Daily Streak</CardTitle>
            <Flame className="w-5 h-5 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-extrabold flex items-baseline gap-2">
              {streak} <span className="text-lg font-bold text-muted-foreground">day{streak !== 1 && 's'}</span>
            </div>
            <p className="text-xs text-muted-foreground">Best: {bestStreak} day{bestStreak !== 1 && 's'}</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-2xl font-bold font-headline text-primary mb-4">
          Your Assignments
        </h2>
        <div className="space-y-4">
          {ASSIGNMENTS.map((assignment) => {
            const lesson = LESSONS.find((l) => l.id === assignment.lessonId);
            if (!lesson) return null;

            const isCompleted = completedLessons.has(lesson.id);
            const dueDate = parseISO(assignment.dueDate);
            const isOverdue = !isCompleted && new Date() > dueDate;
            const timeRemaining = formatDistanceToNow(dueDate, { addSuffix: true });

            return (
              <Card key={assignment.id} className={`${isCompleted ? 'bg-muted/50' : 'bg-card'}`}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${isCompleted ? 'bg-green-500/20 text-green-600' : isOverdue ? 'bg-destructive/20 text-destructive' : 'bg-accent/20 text-accent'}`}>
                      {isCompleted ? <CheckCircle className="w-6 h-6" /> : <lesson.icon className="w-6 h-6" />}
                    </div>
                    <div>
                      <h3 className={`font-semibold ${isCompleted ? 'line-through text-muted-foreground' : ''}`}>{lesson.title}</h3>
                      <p className={`text-sm ${isCompleted ? 'text-muted-foreground' : isOverdue ? 'text-destructive' : 'text-muted-foreground'}`}>
                        {isCompleted ? 'Completed!' : `Due ${timeRemaining}`}
                      </p>
                    </div>
                  </div>
                  {!isCompleted && (
                    <Button asChild variant="secondary" size="sm" className="font-bold">
                      <Link href={`/lessons/${lesson.id}`}>Start</Link>
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
