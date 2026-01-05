'use client';

import { Dashboard } from '@/components/dashboard';
import { GamesView } from '@/components/games-view';
import { UserProvider } from '@/context/user-context';
import { Suspense } from 'react';

export default function GamesPage() {
  return (
    <main className="h-full">
      <UserProvider>
        <Suspense>
          <Dashboard>
            <GamesView />
          </Dashboard>
        </Suspense>
      </UserProvider>
    </main>
  );
}
