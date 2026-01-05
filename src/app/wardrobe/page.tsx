'use client';

import { Dashboard } from '@/components/dashboard';
import { WardrobeView } from '@/components/wardrobe-view';
import { UserProvider } from '@/context/user-context';
import { Suspense } from 'react';

export default function WardrobePage() {
  return (
    <main className="h-full">
      <UserProvider>
        <Suspense>
          <Dashboard>
            <WardrobeView />
          </Dashboard>
        </Suspense>
      </UserProvider>
    </main>
  );
}
