'use client';

import { useState } from 'react';
import { STUDENTS, LESSONS } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Users, BookOpen, Lock, Unlock, Eye } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';

type LessonAssignmentState = {
  [lessonId: string]: boolean;
};

export function TeacherView() {
  const [assignments, setAssignments] = useState<LessonAssignmentState>(
    LESSONS.reduce((acc, lesson) => ({ ...acc, [lesson.id]: true }), {})
  );

  const toggleAssignment = (lessonId: string) => {
    setAssignments((prev) => ({ ...prev, [lessonId]: !prev[lessonId] }));
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-headline tracking-tight text-primary">
          Welcome, Ms. Apple!
        </h1>
        <p className="text-muted-foreground mt-2">
          Here's an overview of your classroom.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users />
              Enrolled Students
            </CardTitle>
            <CardDescription>
              A list of all students in your FINLIT-101 class.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Assignments</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {STUDENTS.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={student.progress} className="w-24" />
                        <span>{student.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {student.completedAssignments} / {LESSONS.length}
                    </TableCell>
                    <TableCell className="text-right">
                        <Button asChild variant="outline" size="sm">
                            <Link href={`/teacher/student/${student.id}`}>
                                <Eye className="mr-2 h-4 w-4" />
                                View
                            </Link>
                        </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen />
              Manage Assignments
            </CardTitle>
            <CardDescription>
              Lock or unlock lessons for your students.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {LESSONS.map((lesson) => (
              <div
                key={lesson.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <lesson.icon className="w-5 h-5 text-muted-foreground" />
                  <span className="font-semibold">{lesson.title}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id={`assignment-${lesson.id}`}
                    checked={assignments[lesson.id]}
                    onCheckedChange={() => toggleAssignment(lesson.id)}
                  />
                  <Label
                    htmlFor={`assignment-${lesson.id}`}
                    className="flex items-center gap-1.5"
                  >
                    {assignments[lesson.id] ? (
                      <>
                        <Unlock className="w-4 h-4 text-green-600" /> Unlocked
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 text-red-600" /> Locked
                      </>
                    )}
                  </Label>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
