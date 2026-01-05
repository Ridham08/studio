'use client';

import { Dashboard } from '@/components/dashboard';
import { LevelPathView } from '@/components/level-path-view';
import { UserProvider } from '@/context/user-context';
import { Suspense } from 'react';

export default function LevelsPage() {
  return (
    <main className="h-full">
      <UserProvider>
        <Suspense>
          <Dashboard>
            <LevelPathView />
          </Dashboard>
        </Suspense>
      </UserProvider>
    </main>
  );
}
