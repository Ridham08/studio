
'use client';

import { TeacherDashboard } from '@/components/teacher-dashboard';
import { StudentDetailView } from '@/components/student-detail-view';
import { Suspense } from 'react';

export default function StudentDetailPage({ params }: { params: { id: string } }) {
  return (
    <main className="h-full">
        <Suspense>
          <TeacherDashboard>
            <StudentDetailView studentId={params.id} />
          </TeacherDashboard>
        </Suspense>
    </main>
  );
}
