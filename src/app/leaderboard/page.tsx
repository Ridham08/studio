'use client';

import { Dashboard } from '@/components/dashboard';
import { UserProvider } from '@/context/user-context';
import { Suspense } from 'react';

export default function LeaderboardPage() {
  return (
    <main className="h-full">
      <UserProvider>
        <Suspense>
          <Dashboard />
        </Suspense>
      </UserProvider>
    </main>
  );
}
