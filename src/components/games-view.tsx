'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wallet, DollarSign } from 'lucide-react';
import Link from 'next/link';

export function GamesView() {
  return (
    <div className="flex flex-col gap-6">
       <div className="text-center">
        <h2 className="text-3xl font-bold font-headline tracking-tight text-primary">
          Finance Mini-Games
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Test your financial skills and earn bonus XP with these fun challenges!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-accent/20 text-accent">
                <Wallet className="w-8 h-8" />
              </div>
              <div>
                <CardTitle>Budgeting Challenge</CardTitle>
                <CardDescription>Can you make it through the month without overspending?</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/games/budgeting-challenge">Play Now</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-secondary/20 text-secondary">
                <DollarSign className="w-8 h-8" />
              </div>
              <div>
                <CardTitle>Coin Collector</CardTitle>
                <CardDescription>A classic snake game with a financial twist.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/games/snake">Play Now</Link>
            </Button>
          </CardContent>
        </Card>

         <Card className="flex flex-col items-center justify-center bg-muted/30 border-dashed border-2 min-h-[180px]">
          <CardHeader className="text-center">
            <CardTitle className="text-muted-foreground">More Games Coming Soon!</CardTitle>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
