'use client';

import { TeacherDashboard } from '@/components/teacher-dashboard';
import { TeacherView } from '@/components/teacher-view';
import { Suspense } from 'react';

export default function TeacherDashboardPage() {
  return (
    <main className="h-full">
        <Suspense>
          <TeacherDashboard>
            <TeacherView />
          </TeacherDashboard>
        </Suspense>
    </main>
  );
}
