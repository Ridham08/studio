'use client';

import { Dashboard } from '@/components/dashboard';
import { UserProvider } from '@/context/user-context';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { LessonPage } from '@/components/lesson-page';
import { LESSONS } from '@/lib/data';

function AppContent() {
  const searchParams = useSearchParams();
  const lessonId = searchParams.get('lesson');
  const lesson = LESSONS.find((l) => l.id === lessonId);

  if (lesson) {
    return <LessonPage lesson={lesson} />;
  }

  return <Dashboard />;
}

export default function Home() {
  return (
    <main className="h-full">
      <UserProvider>
        <Suspense fallback={<Dashboard />}>
          <AppContent />
        </Suspense>
      </UserProvider>
    </main>
  );
}
