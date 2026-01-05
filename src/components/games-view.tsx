'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wallet, DollarSign, ArrowUpCircle, LineChart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function GamesView() {

  const coinClimberImage = PlaceHolderImages.find(p => p.id === 'coin-climber-game');
  const stockSimulatorImage = PlaceHolderImages.find(p => p.id === 'stock-simulator-game');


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
        <Card className="flex flex-col">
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
          <CardContent className="flex-grow flex items-end">
            <Button asChild className="w-full">
              <Link href="/games/budgeting-challenge">Play Now</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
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
          <CardContent className="flex-grow flex items-end">
            <Button asChild className="w-full">
              <Link href="/games/snake">Play Now</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col overflow-hidden">
          {coinClimberImage && (
            <div className="relative h-40">
              <Image 
                src={coinClimberImage.imageUrl} 
                alt="Coin Climber Game"
                fill
                className="object-cover"
                data-ai-hint={coinClimberImage.imageHint}
              />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
               <div className="absolute bottom-4 left-4 flex items-center gap-2">
                 <div className="p-2 rounded-lg bg-background/80 text-primary">
                    <ArrowUpCircle className="w-6 h-6" />
                  </div>
                 <h3 className="text-xl font-bold text-white">Coin Climber</h3>
               </div>
            </div>
          )}
          <CardHeader>
             <CardDescription>Jump your way to riches by collecting coins and avoiding debt!</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-end">
            <Button disabled className="w-full">Coming Soon</Button>
          </CardContent>
        </Card>
        
        <Card className="flex flex-col overflow-hidden">
          {stockSimulatorImage && (
            <div className="relative h-40">
              <Image 
                src={stockSimulatorImage.imageUrl} 
                alt="Stock Simulator Game"
                fill
                className="object-cover"
                data-ai-hint={stockSimulatorImage.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
               <div className="absolute bottom-4 left-4 flex items-center gap-2">
                 <div className="p-2 rounded-lg bg-background/80 text-primary">
                    <LineChart className="w-6 h-6" />
                  </div>
                 <h3 className="text-xl font-bold text-white">Stock Simulator</h3>
               </div>
            </div>
          )}
           <CardHeader>
             <CardDescription>Buy and sell stocks with fake money to learn the market risk-free.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-end">
            <Button disabled className="w-full">Coming Soon</Button>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
