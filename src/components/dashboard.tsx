'use client';
import { useState, useMemo, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/header';
import { WardrobeView } from '@/components/wardrobe-view';
import { LevelPathView } from '@/components/level-path-view';
import { LeaderboardView } from '@/components/leaderboard-view';
import { LessonsView } from '@/components/lessons-view';

import { BookOpen, Shirt, Trophy, Route, Home } from 'lucide-react';

export function Dashboard({children}: {children?: ReactNode}) {
  const pathname = usePathname();

  const NavItem = ({
    href,
    icon: Icon,
    label,
  }: {
    href: string;
    icon: React.ElementType;
    label: string;
  }) => {
    const isActive = pathname === href;
    return (
      <Link
        href={href}
        className={`flex flex-col items-center justify-center gap-1 w-full pt-2 pb-1 text-xs transition-colors ${
          isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary'
        }`}
      >
        <Icon className="h-5 w-5" />
        <span>{label}</span>
      </Link>
    );
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-6 overflow-y-auto pb-24">
        {children}
      </main>
      <footer className="fixed bottom-0 left-0 right-0 bg-card border-t shadow-t-lg z-20">
        <div className="grid grid-cols-5 max-w-lg mx-auto">
          <NavItem href="/home" icon={Home} label="Home" />
          <NavItem href="/lessons" icon={BookOpen} label="Lessons" />
          <NavItem href="/wardrobe" icon={Shirt} label="Wardrobe" />
          <NavItem href="/levels" icon={Route} label="Level Path" />
          <NavItem href="/leaderboard" icon={Trophy} label="Leaderboard" />
        </div>
      </footer>
    </div>
  );
}
