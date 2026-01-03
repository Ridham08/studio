'use client';

import { useUser } from '@/context/user-context';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Flame, Star, Gift } from 'lucide-react';
import { LEVEL_THRESHOLDS } from '@/lib/data';
import { PigIcon } from '@/components/icons/pig-icon';

export function Header() {
  const { level, xp, streak, claimDailyReward, lastLogin } = useUser();

  const currentLevelXp = LEVEL_THRESHOLDS[level - 1] ?? 0;
  const nextLevelXp = LEVEL_THRESHOLDS[level] ?? LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
  const xpInLevel = xp - currentLevelXp;
  const xpForNextLevel = nextLevelXp - currentLevelXp;
  const progress = xpForNextLevel > 0 ? (xpInLevel / xpForNextLevel) * 100 : 100;

  const today = new Date().toDateString();
  const canClaim = lastLogin !== today;

  return (
    <header className="border-b bg-card shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <PigIcon className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold text-primary font-headline tracking-tighter">
              VestEd
            </h1>
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Star className="h-5 w-5 text-yellow-400" />
                <span>Level {level}</span>
              </div>
              <div className="hidden md:flex items-center gap-2 text-sm font-semibold">
                <Flame className="h-5 w-5 text-orange-500" />
                <span>{streak} Day{streak !== 1 && 's'}</span>
              </div>
            </div>
            <div className="w-24 md:w-32">
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-muted-foreground text-center mt-1">
                {xp}/{nextLevelXp} XP
              </p>
            </div>
            <Button size="sm" onClick={claimDailyReward} disabled={!canClaim}>
              <Gift className="h-4 w-4 mr-2" />
              <span className='hidden sm:inline'>Claim Daily</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
