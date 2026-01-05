'use client';

import { Dashboard } from '@/components/dashboard';
import { AccountView } from '@/components/account-view';
import { UserProvider } from '@/context/user-context';
import { Suspense } from 'react';

export default function AccountPage() {
  return (
    <main className="h-full">
      <UserProvider>
        <Suspense>
          <Dashboard>
            <AccountView />
          </Dashboard>
        </Suspense>
      </UserProvider>
    </main>
  );
}
