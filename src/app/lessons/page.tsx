'use client';

import { Dashboard } from '@/components/dashboard';
import { LessonsView } from '@/components/lessons-view';
import { UserProvider } from '@/context/user-context';
import { Suspense } from 'react';

export default function LessonsPage() {
  return (
    <main className="h-full">
      <UserProvider>
        <Suspense>
          <Dashboard>
            <LessonsView />
          </Dashboard>
        </Suspense>
      </UserProvider>
    </main>
  );
}
