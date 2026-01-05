import type { Item, Lesson, Assignment, Student, StudentPerformance } from '@/lib/types';
import {
  Landmark,
  CreditCard,
  ReceiptText,
  PiggyBank,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';

export const LEVEL_THRESHOLDS = [
  0, 100, 250, 500, 1000, 2000, 4000, 8000, 15000,
];

export const ALL_ITEMS: Item[] = [
  { id: 'beanie', name: 'Beanie', type: 'hat', level: 1 },
  { id: 'top-hat', name: 'Top Hat', type: 'hat', level: 3 },
  { id: 'crown', name: 'Crown', type: 'hat', level: 7 },
  { id: 'green-tee', name: 'Green Tee', type: 'shirt', level: 1 },
  { id: 'business-suit', name: 'Business Suit', type: 'shirt', level: 4 },
  { id: 'hoodie', name: 'Hoodie', type: 'shirt', level: 6 },
  { id: 'sneakers', name: 'Sneakers', type: 'shoes', level: 2 },
  { id: 'leather-shoes', name: 'Leather Shoes', type: 'shoes', level: 5 },
  { id: 'boots', name: 'Boots', type: 'shoes', level: 8 },
  { id: 'microphone', name: 'Microphone', type: 'accessory', level: 3 },
  { id: 'money-bag', name: 'Money Bag', type: 'accessory', level: 5 },
  { id: 'diamond', name: 'Diamond', type: 'accessory', level: 9 },
];

export const LESSONS: Lesson[] = [
  {
    id: 'l1',
    title: 'What is a Loan?',
    description: 'Understand the basics of borrowing money.',
    xp: 50,
    icon: Landmark,
    questions: [
      {
        text: 'What is the extra money you pay back when you take out a loan called?',
        options: ['Interest', 'A gift', 'Bonus money', 'Free cash'],
        correctAnswer: 0,
      },
      {
        text: 'Who can give you a loan?',
        options: ['Only friends', 'A bank', 'A stranger on the street', 'Nobody'],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: 'l2',
    title: 'Credit Cards 101',
    description: 'Learn how credit cards work and how to use them wisely.',
    xp: 75,
    icon: CreditCard,
    questions: [
        {
            text: 'Using a credit card is like...',
            options: ['Using your own money', 'Getting free money', 'Taking a small, short-term loan', 'A magic trick'],
            correctAnswer: 2,
        },
        {
            text: 'What happens if you don\'t pay your credit card bill in full?',
            options: ['Nothing', 'You get charged interest', 'The bank forgets about it', 'You get a thank you card'],
            correctAnswer: 1,
        },
        {
            text: 'A good credit score can help you...',
            options: ['Run faster', 'Get better loan terms in the future', 'Bake a cake', 'Predict the weather'],
            correctAnswer: 1,
        }
    ]
  },
  {
    id: 'l3',
    title: 'Understanding Taxes',
    description: 'A simple introduction to why we pay taxes.',
    xp: 100,
    icon: ReceiptText,
    questions: [
        {
            text: 'Who collects taxes?',
            options: ['Your school', 'The government', 'Supermarkets', 'Your parents'],
            correctAnswer: 1,
        },
        {
            text: 'What are taxes used for?',
            options: ['To buy video games for everyone', 'To pay for public services like roads and schools', 'To throw big parties', 'They are thrown away'],
            correctAnswer: 1,
        }
    ]
  },
  {
    id: 'l4',
    title: 'The Power of Saving',
    description: 'Discover the importance of saving for the future.',
    xp: 50,
    icon: PiggyBank,
    questions: [
        {
            text: 'What is a good reason to save money?',
            options: ['To buy something you really want later', 'To have it for emergencies', 'To build wealth over time', 'All of the above'],
            correctAnswer: 3,
        },
        {
            text: 'Where is a safe place to keep your savings?',
            options: ['Under your mattress', 'In a piggy bank', 'In a bank savings account', 'Buried in the yard'],
            correctAnswer: 2,
        }
    ]
  },
  {
    id: 'l5',
    title: 'Intro to Investing',
    description: 'Learn how to make your money grow.',
    xp: 120,
    icon: TrendingUp,
    questions: [
        {
            text: 'What is a common way to invest your money?',
            options: ['Buying lottery tickets', 'Buying stocks or mutual funds', 'Hiding it', 'Giving it away'],
            correctAnswer: 1,
        },
        {
            text: 'Investing always involves some amount of...?',
            options: ['Risk', 'Certainty', 'Magic', 'Candy'],
            correctAnswer: 0,
        },
        {
            text: 'What is it called when your investment earnings start making their own earnings?',
            options: ['A miracle', 'Compound interest', 'Double money', 'A financial echo'],
            correctAnswer: 1,
        }
    ]
  },
  {
    id: 'l6',
    title: 'Insurance Basics',
    description: 'Protect yourself and your assets from the unexpected.',
    xp: 80,
    icon: ShieldCheck,
    questions: [
        {
            text: 'What is the main purpose of insurance?',
            options: ['To make you rich', 'To protect you financially from unexpected events', 'To pay for your groceries', 'It\'s a type of lottery'],
            correctAnswer: 1,
        },
        {
            text: 'The regular payment you make for an insurance policy is called a...?',
            options: ['Premium', 'Deductible', 'Claim', 'Bonus'],
            correctAnswer: 0,
        }
    ]
  },
];


const today = new Date();
const getFutureDate = (days: number) => {
    const date = new Date();
    date.setDate(today.getDate() + days);
    return date.toISOString();
}

export const ASSIGNMENTS: Assignment[] = [
    {
        id: 'as1',
        lessonId: 'l2',
        dueDate: getFutureDate(3), // Due in 3 days
    },
    {
        id: 'as2',
        lessonId: 'l5',
        dueDate: getFutureDate(-2), // Overdue by 2 days
    },
    {
        id: 'as3',
        lessonId: 'l1',
        dueDate: getFutureDate(7), // Due in 7 days
    },
];

export const STUDENTS: Student[] = [
    { id: 'student1', name: 'Alex Johnson', progress: 80, completedAssignments: 4, level: 7, xp: 7500 },
    { id: 'student2', name: 'Brianna Smith', progress: 95, completedAssignments: 5, level: 8, xp: 9200 },
    { id: 'student3', name: 'Chris Lee', progress: 60, completedAssignments: 3, level: 5, xp: 3100 },
    { id: 'student4', name: 'Diana Garcia', progress: 75, completedAssignments: 4, level: 6, xp: 5500 },
    { id: 'student5', name: 'Ethan Martinez', progress: 40, completedAssignments: 2, level: 3, xp: 850 },
    { id: 'student6', name: 'Fiona Chen', progress: 100, completedAssignments: 5, level: 8, xp: 11000 },
];

export const STUDENT_PERFORMANCE: StudentPerformance[] = [
    // Alex Johnson's performance
    { studentId: 'student1', lessonId: 'l1', answers: { 0: 0, 1: 1 } }, // All correct
    { studentId: 'student1', lessonId: 'l2', answers: { 0: 2, 1: 1, 2: 1 } }, // All correct
    { studentId: 'student1', lessonId: 'l3', answers: { 0: 1, 1: 0 } }, // One wrong
    { studentId: 'student1', lessonId: 'l4', answers: { 0: 3, 1: 2 } }, // All correct
    // Brianna Smith
    { studentId: 'student2', lessonId: 'l1', answers: { 0: 0, 1: 1 } },
    { studentId: 'student2', lessonId: 'l2', answers: { 0: 2, 1: 1, 2: 1 } },
    { studentId: 'student2', lessonId: 'l3', answers: { 0: 1, 1: 1 } },
    { studentId: 'student2', lessonId: 'l4', answers: { 0: 3, 1: 2 } },
    { studentId: 'student2', lessonId: 'l5', answers: { 0: 1, 1: 0, 2: 1 } },
    // Chris Lee
    { studentId: 'student3', lessonId: 'l1', answers: { 0: 1, 1: 1 } }, // One wrong
    { studentId: 'student3', lessonId: 'l4', answers: { 0: 0, 1: 2 } }, // One wrong
    { studentId: 'student3', lessonId: 'l6', answers: { 0: 1, 1: 0 } }, // All correct
     // Diana Garcia
    { studentId: 'student4', lessonId: 'l1', answers: { 0: 0, 1: 1 } },
    { studentId: 'student4', lessonId: 'l2', answers: { 0: 2, 1: 0, 2: 1 } }, // One wrong
    { studentId: 'student4', lessonId: 'l3', answers: { 0: 1, 1: 1 } },
    { studentId: 'student4', lessonId: 'l4', answers: { 0: 3, 1: 2 } },
];
