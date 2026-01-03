import { Dashboard } from '@/components/dashboard';
import { UserProvider } from '@/context/user-context';

export default function Home() {
  return (
    <main className="h-full">
      <UserProvider>
        <Dashboard />
      </UserProvider>
    </main>
  );
}
