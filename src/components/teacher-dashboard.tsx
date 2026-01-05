'use client';
import { type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LogOut, School } from 'lucide-react';

export function TeacherDashboard({children}: {children?: ReactNode}) {
  const router = useRouter();

  const handleSignOut = () => {
    router.push('/login');
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <header className="border-b bg-card shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 text-lg font-bold text-primary">
                <School />
                <span>Teacher Dashboard</span>
            </div>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-grow container mx-auto px-4 py-6 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
