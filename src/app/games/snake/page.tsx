'use client';

import { SnakeGame } from '@/components/snake-game';
import { UserProvider } from '@/context/user-context';
import { Suspense } from 'react';

export default function SnakeGamePage() {
  return (
    <main className="h-full">
      <UserProvider>
        <Suspense>
            <SnakeGame />
        </Suspense>
      </UserProvider>
    </main>
  );
}
