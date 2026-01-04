'use client';

import { useUser } from '@/context/user-context';
import { ALL_ITEMS, LEVEL_THRESHOLDS } from '@/lib/data';
import type { Item } from '@/lib/types';
import { Check, Lock, Sparkles, ArrowDown } from 'lucide-react';
import { Fragment } from 'react';
import { CLOTHING_MAP } from '@/components/character/clothing-map';

export function LevelPathView() {
  const { level, xp } = useUser();
  const maxLevel = LEVEL_THRESHOLDS.length -1;

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold font-headline tracking-tight text-primary">
          Your Level Path
        </h2>
        <p className="text-muted-foreground">See the rewards that await you as you learn and grow!</p>
      </div>
      
      <div className="relative pl-8">
        {/* The path line */}
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-border rounded-full" />
        
        {LEVEL_THRESHOLDS.map((threshold, index) => {
          const currentPathLevel = index + 1;
          if (currentPathLevel === 0) return null; // Skip level 0 threshold

          const isUnlocked = level >= currentPathLevel;
          const isCurrentLevel = level === currentPathLevel;
          
          const itemsForLevel = ALL_ITEMS.filter(item => item.level === currentPathLevel);
          
          return (
            <Fragment key={`level-path-${currentPathLevel}`}>
              <div className="relative mb-8">
                {/* Level Dot */}
                <div className={`absolute -left-3.5 top-1.5 w-8 h-8 rounded-full flex items-center justify-center border-4 ${
                  isUnlocked ? 'bg-primary border-primary/20' : 'bg-muted border-background'
                }`}>
                  {isUnlocked ? (
                    <Check className="w-5 h-5 text-primary-foreground" />
                  ) : (
                    <Lock className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
                
                <div className="ml-8">
                  <div className={`p-4 rounded-lg border-2 ${isCurrentLevel ? 'border-primary bg-primary/5' : 'bg-card border-transparent'}`}>
                    <h3 className="text-lg font-bold flex items-center gap-2">
                       Level {currentPathLevel}
                      {isUnlocked && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-accent text-accent-foreground">UNLOCKED</span>}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Reach {threshold.toLocaleString()} XP
                    </p>

                    {itemsForLevel.length > 0 ? (
                      <div className='flex flex-wrap gap-2'>
                        {itemsForLevel.map(item => <ItemPreviewCard key={item.id} item={item} />)}
                      </div>
                    ) : (
                       <p className="text-sm text-center text-muted-foreground italic py-4">No new items unlocked at this level.</p>
                    )}
                  </div>
                </div>
              </div>

              {currentPathLevel < maxLevel && (
                  <div className="h-8 flex justify-center items-center relative">
                      <ArrowDown className="w-5 h-5 text-muted-foreground/50 absolute left-[22px]" />
                  </div>
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}


function ItemPreviewCard({ item }: { item: Item }) {
    const ItemComponent = CLOTHING_MAP[item.id];
  return (
    <div className="p-3 rounded-md bg-muted/50 border flex flex-col items-center gap-2 w-28 text-center">
      <div className="w-16 h-16 rounded-md bg-muted flex items-center justify-center overflow-hidden relative">
        {ItemComponent && <ItemComponent className="absolute inset-0 w-full h-full scale-[2] origin-bottom" />}
      </div>
      <p className="text-xs font-semibold capitalize">{item.name}</p>
    </div>
  )
}
