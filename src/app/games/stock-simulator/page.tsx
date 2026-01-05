
'use client';

import { StockSimulator } from '@/components/stock-simulator';
import { UserProvider } from '@/context/user-context';
import { Suspense } from 'react';

export default function StockSimulatorPage() {
  return (
    <main className="h-full">
      <UserProvider>
        <Suspense>
            <StockSimulator />
        </Suspense>
      </UserProvider>
    </main>
  );
}
