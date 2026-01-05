'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';
import { ALL_ITEMS, LEVEL_THRESHOLDS } from '@/lib/data';
import type { EquippedItems, Item } from '@/lib/types';
import { Zap } from 'lucide-react';

interface UserContextType {
  xp: number;
  level: number;
  streak: number;
  bestStreak: number;
  unlockedItems: Item[];
  equippedItems: EquippedItems;
  lastLogin: string | null;
  addXp: (amount: number, silent?: boolean) => void;
  equipItem: (item: Item) => void;
  claimDailyReward: () => void;
  setEquippedItems: (items: EquippedItems) => void;
  completedLessons: Set<string>;
  completeLesson: (lessonId: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const { toast } = useToast();
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [unlockedItems, setUnlockedItems] = useState<Item[]>([]);
  const [equippedItems, setEquippedItems] = useState<EquippedItems>({
    hat: null,
    shirt: 'green-tee',
    shoes: null,
    accessory: null,
  });
  const [lastLogin, setLastLogin] = useState<string | null>(null);
  const [completedLessons, setCompletedLessons] = useState(new Set<string>());

  useEffect(() => {
    const currentUnlocked = ALL_ITEMS.filter((item) => item.level <= level);
    setUnlockedItems(currentUnlocked);
  }, [level]);

  const addXp = useCallback((amount: number, silent = false) => {
    const newXp = xp + amount;
    setXp(newXp);
    if (!silent) {
        toast({
          title: `+${amount} XP!`,
          description: 'Great job!',
        });
    }

    const newLevel = LEVEL_THRESHOLDS.filter((threshold) => newXp >= threshold).length;
    if (newLevel > level) {
      setLevel(newLevel);
      toast({
        title: 'Leveled Up!',
        description: `You've reached level ${newLevel}!`,
        action: (
          <div className="text-accent-foreground p-2 rounded-full bg-accent/80">
            <Zap className="h-5 w-5" />
          </div>
        ),
      });
    }
  }, [xp, level, toast]);
  
  const completeLesson = (lessonId: string) => {
    setCompletedLessons(prev => new Set(prev).add(lessonId));
  };

  const equipItem = (item: Item) => {
    setEquippedItems((prev) => ({ ...prev, [item.type]: item.id }));
  };

  const claimDailyReward = () => {
    const today = new Date().toDateString();
    if (lastLogin !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const newStreak = lastLogin === yesterday.toDateString() ? streak + 1 : 1;
        setStreak(newStreak);
        if (newStreak > bestStreak) {
            setBestStreak(newStreak);
        }
        setLastLogin(today);
        const rewardXp = 25 + newStreak * 5;
        addXp(rewardXp);
        toast({
            title: 'Daily Reward Claimed!',
            description: `You earned ${rewardXp} XP. Your streak is now ${newStreak}!`,
        });
    } else {
        toast({
            title: 'Already Claimed',
            description: 'You can claim your next daily reward tomorrow.',
            variant: "destructive"
        })
    }
  };


  const value = {
    xp,
    level,
    streak,
    bestStreak,
    unlockedItems,
    equippedItems,
    lastLogin,
    addXp,
    equipItem,
    claimDailyReward,
    setEquippedItems,
    completedLessons,
    completeLesson,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
