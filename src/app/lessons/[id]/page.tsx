'use client';

import { LessonPage } from '@/components/lesson-page';
import { UserProvider } from '@/context/user-context';

export default function LessonDetailsPage({ params }: { params: { id: string } }) {
  return (
    <main className="h-full">
      <UserProvider>
        <LessonPage lessonId={params.id} />
      </UserProvider>
    </main>
  );
}
