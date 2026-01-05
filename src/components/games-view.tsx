'use client';

import { Gamepad2 } from 'lucide-react';

export function GamesView() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center gap-6">
        <div className="bg-primary/10 p-6 rounded-full">
            <Gamepad2 className="w-16 h-16 text-primary" />
        </div>
      <h2 className="text-3xl font-bold font-headline text-primary">
        Mini-Games Coming Soon!
      </h2>
      <p className="text-lg text-muted-foreground max-w-md">
        Get ready for some fun challenges! We're working on exciting new games to help you learn and earn rewards.
      </p>
    </div>
  );
}
