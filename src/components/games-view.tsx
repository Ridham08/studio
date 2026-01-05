'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wallet, DollarSign, ArrowUpCircle, LineChart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function GamesView() {

  const budgetingChallengeImage = PlaceHolderImages.find(p => p.id === 'budgeting-challenge-game');
  const coinCollectorImage = PlaceHolderImages.find(p => p.id === 'coin-collector-game');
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
        <Card className="flex flex-col overflow-hidden">
          {budgetingChallengeImage && (
            <div className="relative h-40">
              <Image 
                src={budgetingChallengeImage.imageUrl} 
                alt="Budgeting Challenge Game"
                fill
                className="object-cover"
                data-ai-hint={budgetingChallengeImage.imageHint}
              />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
               <div className="absolute bottom-4 left-4 flex items-center gap-2">
                 <div className="p-2 rounded-lg bg-background/80 text-primary">
                    <Wallet className="w-6 h-6" />
                  </div>
                 <h3 className="text-xl font-bold text-white">Budgeting Challenge</h3>
               </div>
            </div>
          )}
          <CardHeader>
             <CardDescription>Can you make it through the month without overspending?</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-end">
            <Button asChild className="w-full">
              <Link href="/games/budgeting-challenge">Play Now</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col overflow-hidden">
          {coinCollectorImage && (
            <div className="relative h-40">
              <Image 
                src={coinCollectorImage.imageUrl} 
                alt="Coin Collector Game"
                fill
                className="object-cover"
                data-ai-hint={coinCollectorImage.imageHint}
              />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
               <div className="absolute bottom-4 left-4 flex items-center gap-2">
                 <div className="p-2 rounded-lg bg-background/80 text-primary">
                    <DollarSign className="w-6 h-6" />
                  </div>
                 <h3 className="text-xl font-bold text-white">Coin Collector</h3>
               </div>
            </div>
          )}
          <CardHeader>
             <CardDescription>A classic snake game with a financial twist.</CardDescription>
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
            <Button asChild className="w-full">
              <Link href="/games/stock-simulator">Play Now</Link>
            </Button>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
