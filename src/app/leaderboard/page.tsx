'use client';

import { Dashboard } from '@/components/dashboard';
import { LeaderboardView } from '@/components/leaderboard-view';
import { UserProvider } from '@/context/user-context';
import { Suspense } from 'react';

export default function LeaderboardPage() {
  return (
    <main className="h-full">
      <UserProvider>
        <Suspense>
          <Dashboard>
            <LeaderboardView />
          </Dashboard>
        </Suspense>
      </UserProvider>
    </main>
  );
}
