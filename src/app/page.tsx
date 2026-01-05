
'use client';

import { LessonsView } from '@/components/lessons-view';
import { UserProvider } from '@/context/user-context';
import { Dashboard } from '@/components/dashboard';

export default function Home() {
  return (
    <main className="h-full">
       <UserProvider>
          <Dashboard>
            <LessonsView />
          </Dashboard>
        </UserProvider>
    </main>
  );
}
