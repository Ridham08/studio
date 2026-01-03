import type { Item, Lesson } from '@/lib/types';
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
  },
  {
    id: 'l2',
    title: 'Credit Cards 101',
    description: 'Learn how credit cards work and how to use them wisely.',
    xp: 75,
    icon: CreditCard,
  },
  {
    id: 'l3',
    title: 'Understanding Taxes',
    description: 'A simple introduction to why we pay taxes.',
    xp: 100,
    icon: ReceiptText,
  },
  {
    id: 'l4',
    title: 'The Power of Saving',
    description: 'Discover the importance of saving for the future.',
    xp: 50,
    icon: PiggyBank,
  },
  {
    id: 'l5',
    title: 'Intro to Investing',
    description: 'Learn how to make your money grow.',
    xp: 120,
    icon: TrendingUp,
  },
  {
    id: 'l6',
    title: 'Insurance Basics',
    description: 'Protect yourself and your assets from the unexpected.',
    xp: 80,
    icon: ShieldCheck,
  },
];
