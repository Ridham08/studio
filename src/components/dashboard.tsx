'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Header } from '@/components/header';
import { LessonsView } from '@/components/lessons-view';
import { WardrobeView } from '@/components/wardrobe-view';
import { BookOpen, Shirt } from 'lucide-react';

export function Dashboard() {
  return (
    <div className="flex flex-col h-full bg-background">
      <Header />
      <div className="flex-grow container mx-auto px-4 py-6">
        <Tabs defaultValue="lessons" className="flex flex-col h-full">
          <TabsList className="mx-auto w-full max-w-sm grid grid-cols-2">
            <TabsTrigger value="lessons" className="gap-2">
              <BookOpen className="h-4 w-4" /> Lessons
            </TabsTrigger>
            <TabsTrigger value="wardrobe" className="gap-2">
              <Shirt className="h-4 w-4" /> Wardrobe
            </TabsTrigger>
          </TabsList>
          <TabsContent value="lessons" className="flex-grow mt-6">
            <LessonsView />
          </TabsContent>
          <TabsContent value="wardrobe" className="flex-grow mt-6">
            <WardrobeView />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
