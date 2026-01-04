'use client';
import { useState } from 'react';
import { Header } from '@/components/header';
import { LessonsView } from '@/components/lessons-view';
import { WardrobeView } from '@/components/wardrobe-view';
import { LevelPathView } from '@/components/level-path-view';
import { LeaderboardView } from '@/components/leaderboard-view';

import { BookOpen, Shirt, Trophy, Route } from 'lucide-react';

type Tab = 'lessons' | 'wardrobe' | 'levels' | 'leaderboard';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('lessons');

  const renderContent = () => {
    switch (activeTab) {
      case 'lessons':
        return <LessonsView />;
      case 'wardrobe':
        return <WardrobeView />;
      case 'levels':
        return <LevelPathView />;
      case 'leaderboard':
        return <LeaderboardView />;
      default:
        return <LessonsView />;
    }
  };

  const NavItem = ({ tab, icon: Icon, label }: { tab: Tab, icon: React.ElementType, label: string }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex flex-col items-center justify-center gap-1 w-full pt-2 pb-1 text-xs transition-colors ${
        activeTab === tab
          ? 'text-primary'
          : 'text-muted-foreground hover:text-primary'
      }`}
    >
      <Icon className="h-5 w-5" />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="flex flex-col h-full bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-6 overflow-y-auto pb-24">
        {renderContent()}
      </main>
      <footer className="fixed bottom-0 left-0 right-0 bg-card border-t shadow-t-lg z-20">
        <div className="grid grid-cols-4 max-w-lg mx-auto">
          <NavItem tab="lessons" icon={BookOpen} label="Lessons" />
          <NavItem tab="wardrobe" icon={Shirt} label="Wardrobe" />
          <NavItem tab="levels" icon={Route} label="Level Path" />
          <NavItem tab="leaderboard" icon={Trophy} label="Leaders" />
        </div>
      </footer>
    </div>
  );
}
