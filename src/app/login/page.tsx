'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PigIcon } from '@/components/icons/pig-icon';
import { User, School } from 'lucide-react';

type Role = 'student' | 'teacher' | null;

export default function LoginPage() {
  const [role, setRole] = useState<Role>(null);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Fake login logic
    if (role === 'teacher') {
      router.push('/teacher/dashboard');
    } else {
      router.push('/home');
    }
  };

  if (!role) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="text-center mb-8">
            <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                <PigIcon className="w-16 h-16 text-primary" />
            </div>
            <h1 className="text-4xl font-bold font-headline tracking-tight text-primary">
            Welcome to VestEd
            </h1>
            <p className="text-muted-foreground mt-2">Your fun guide to financial literacy!</p>
        </div>
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Choose your role</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button variant="outline" size="lg" className="h-24 flex-col gap-2" onClick={() => setRole('student')}>
              <User className="w-8 h-8" />
              <span>I'm a Student</span>
            </Button>
            <Button variant="outline" size="lg" className="h-24 flex-col gap-2" onClick={() => setRole('teacher')}>
              <School className="w-8 h-8" />
              <span>I'm a Teacher</span>
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
       <div className="text-center mb-8">
          <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
              <PigIcon className="w-16 h-16 text-primary" />
          </div>
          <h1 className="text-4xl font-bold font-headline tracking-tight text-primary">
            Sign In
          </h1>
          <p className="text-muted-foreground mt-2">Enter your details to access your {role} account.</p>
      </div>
      <Card className="w-full max-w-sm">
        <form onSubmit={handleLogin}>
          <CardHeader>
            <CardTitle className="capitalize">{role} Login</CardTitle>
            <CardDescription>
              Enter your credentials to continue.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder={role === 'teacher' ? 'teacher@example.com' : 'm@example.com'} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" type="submit">Sign In</Button>
             <p className="text-xs text-muted-foreground text-center">
                Don't have an account?{' '}
                <button type="button" className="underline font-semibold">
                    Sign Up
                </button>
             </p>
          </CardFooter>
        </form>
      </Card>
       <Button variant="link" onClick={() => setRole(null)} className="mt-4">
        Back to role selection
      </Button>
    </main>
  );
}
