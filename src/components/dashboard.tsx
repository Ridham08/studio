'use client';
import { useState, useMemo, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/header';
import { WardrobeView } from '@/components/wardrobe-view';
import { LevelPathView } from '@/components/level-path-view';
import { LeaderboardView } from '@/components/leaderboard-view';
import { LessonsView } from '@/components/lessons-view';

import { BookOpen, Shirt, Trophy, Route } from 'lucide-react';

type Tab = 'wardrobe' | 'levels' | 'leaderboard';

export function Dashboard() {
  const pathname = usePathname();
  const activeTab = useMemo(() => {
    if (pathname.startsWith('/wardrobe')) return 'wardrobe';
    if (pathname.startsWith('/levels')) return 'levels';
    if (pathname.startsWith('/leaderboard')) return 'leaderboard';
    return null;
  }, [pathname]);

  const renderContent = (): ReactNode => {
    switch (activeTab) {
      case 'wardrobe':
        return <WardrobeView />;
      case 'levels':
        return <LevelPathView />;
      case 'leaderboard':
        return <LeaderboardView />;
      default:
        // This case is for the root path '/'
        // We will show the character and some stats
        return <HomeView />;
    }
  };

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
        {pathname.startsWith('/lessons') ? <LessonsView /> : renderContent()}
      </main>
      <footer className="fixed bottom-0 left-0 right-0 bg-card border-t shadow-t-lg z-20">
        <div className="grid grid-cols-4 max-w-lg mx-auto">
          <NavItem href="/lessons" icon={BookOpen} label="Lessons" />
          <NavItem href="/wardrobe" icon={Shirt} label="Wardrobe" />
          <NavItem href="/levels" icon={Route} label="Level Path" />
          <NavItem href="/leaderboard" icon={Trophy} label="Leaderboard" />
        </div>
      </footer>
    </div>
  );
}

import { useUser } from '@/context/user-context';
import { CharacterDisplay } from './character-display';

function HomeView() {
  const { equippedItems, level, xp } = useUser();
  return (
    <div className="flex flex-col items-center justify-center h-full text-center gap-8 pt-8">
      <h2 className="text-3xl font-bold font-headline tracking-tight text-primary">
        Welcome Back!
      </h2>
      <CharacterDisplay equippedItems={equippedItems} />
      <div className="flex gap-8">
        <div>
            <p className='text-2xl font-bold'>{level}</p>
            <p className='text-muted-foreground'>Level</p>
        </div>
         <div>
            <p className='text-2xl font-bold'>{xp}</p>
            <p className='text-muted-foreground'>XP</p>
        </div>
      </div>
    </div>
  );
}
