'use client';

import { Dashboard } from '@/components/dashboard';
import { HomeView } from '@/components/home-view';
import { UserProvider } from '@/context/user-context';
import { Suspense } from 'react';

export default function HomePage() {
  return (
    <main className="h-full">
      <UserProvider>
        <Suspense>
          <Dashboard>
            <HomeView />
          </Dashboard>
        </Suspense>
      </UserProvider>
    </main>
  );
}
