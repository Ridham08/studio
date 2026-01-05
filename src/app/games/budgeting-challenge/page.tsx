'use client';

import { BudgetingChallenge } from '@/components/budgeting-challenge';
import { UserProvider } from '@/context/user-context';
import { Suspense } from 'react';

export default function BudgetingChallengePage() {
  return (
    <main className="h-full">
      <UserProvider>
        <Suspense>
            <BudgetingChallenge />
        </Suspense>
      </UserProvider>
    </main>
  );
}
