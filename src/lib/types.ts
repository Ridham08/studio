import type { LucideIcon } from 'lucide-react';

export type ItemType = 'hat' | 'shirt' | 'shoes' | 'accessory';

export type Item = {
  id: string;
  name: string;
  type: ItemType;
  level: number;
};

export type EquippedItems = {
  hat: string | null;
  shirt: string | null;
  shoes: string | null;
  accessory: string | null;
};

export type Question = {
  text: string;
  options: string[];
  correctAnswer: number; // index of the correct option
};

export type Lesson = {
  id: string;
  title: string;
  description: string;
  xp: number;
  icon: LucideIcon;
  questions: Question[];
};

export type Assignment = {
    id: string;
    lessonId: string;
    dueDate: string; // ISO 8601 date string
};

export type Student = {
    id: string;
    name: string;
    progress: number; // Overall percentage
    completedAssignments: number;
    level: number;
    xp: number;
}

export type StudentPerformance = {
    studentId: string;
    lessonId: string;
    // Question index -> Answer index
    answers: Record<number, number>; 
}
