'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useUser } from '@/context/user-context';
import { ArrowLeft, Wallet, Repeat, Award } from 'lucide-react';
import { useRouter } from 'next/navigation';

type GameState = 'playing' | 'won' | 'lost';
type Event = {
    description: string;
    cost: number;
    isChoice: boolean;
};

const INITIAL_BALANCE = 1500;
const EVENTS: Event[] = [
    { description: "Your landlord just reminded you rent is due.", cost: 500, isChoice: false },
    { description: "Time to buy groceries for the week.", cost: 80, isChoice: false },
    { description: "Your friends invite you to a concert. Tickets are $50.", cost: 50, isChoice: true },
    { description: "Your phone bill is due.", cost: 60, isChoice: false },
    { description: "You find a cool new video game you want to buy.", cost: 70, isChoice: true },
    { description: "Unexpected car repair needed.", cost: 200, isChoice: false },
    { description: "Your favorite pizza place has a 2-for-1 deal.", cost: 25, isChoice: true },
    { description: "Monthly subscription for a streaming service is due.", cost: 15, isChoice: false },
];

export function BudgetingChallenge() {
    const router = useRouter();
    const { addXp } = useUser();
    const [balance, setBalance] = useState(INITIAL_BALANCE);
    const [eventIndex, setEventIndex] = useState(0);
    const [gameState, setGameState] = useState<GameState>('playing');
    const progress = (eventIndex / EVENTS.length) * 100;
    const currentEvent = EVENTS[eventIndex];

    useEffect(() => {
        if (gameState === 'playing' && currentEvent && !currentEvent.isChoice) {
            const timer = setTimeout(() => {
                setBalance(prev => prev - currentEvent.cost);
                goToNextEvent();
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [eventIndex, gameState, currentEvent]);


    const handleChoice = (spend: boolean) => {
        const event = EVENTS[eventIndex];
        if (spend) {
            setBalance(prev => prev - event.cost);
        }
        goToNextEvent();
    };

    const goToNextEvent = () => {
        if (eventIndex + 1 >= EVENTS.length) {
            // This check needs to use the most up-to-date balance.
            // Since setState is async, we calculate it directly.
            const event = EVENTS[eventIndex];
            const finalBalance = balance - (event.isChoice ? 0 : event.cost); // Re-check last event if it was automatic
            
            // A better way is to check the balance *after* the next state is set.
            // We can do that by passing a function to setEventIndex and checking there.
            setEventIndex(prev => prev + 1);

        } else {
            setEventIndex(prev => prev + 1);
        }
    };

    // Check for game over condition
    useEffect(() => {
        if (eventIndex >= EVENTS.length) {
             if (balance >= 0) {
                setGameState('won');
                addXp(50, true);
            } else {
                setGameState('lost');
            }
        }
    }, [eventIndex, balance, addXp]);
    
    const restartGame = () => {
        setBalance(INITIAL_BALANCE);
        setEventIndex(0);
        setGameState('playing');
    }


    const renderGameState = () => {
        if (gameState === 'won') {
            return (
                 <div className="text-center flex flex-col items-center gap-4">
                    <h3 className="text-2xl font-bold">You did it!</h3>
                    <p>You made it through the month with a positive balance. Great budgeting!</p>
                    <div className="flex items-center gap-2 font-bold text-green-600 text-xl p-4 bg-green-100 rounded-lg">
                        <Award /> You earned 50 XP!
                    </div>
                </div>
            )
        }
        if (gameState === 'lost') {
            return (
                 <div className="text-center flex flex-col items-center gap-4">
                    <h3 className="text-2xl font-bold">Oh no!</h3>
                    <p>You've ended the month with a negative balance. Better luck next time!</p>
                     <div className="font-bold text-destructive text-xl p-4 bg-destructive/10 rounded-lg">
                        Final Balance: ${balance.toFixed(2)}
                    </div>
                </div>
            )
        }
        return (
            <div className="text-center">
                 <p className="text-lg mb-4">{currentEvent?.description}</p>
                {currentEvent?.isChoice && (
                    <div className="flex justify-center gap-4">
                        <Button onClick={() => handleChoice(true)} variant="destructive">Spend ${currentEvent.cost}</Button>
                        <Button onClick={() => handleChoice(false)} variant="secondary">Save</Button>
                    </div>
                )}
            </div>
        )
    }

  return (
    <div className="flex justify-center items-center h-full p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
           <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                     <CardTitle className="text-2xl flex items-center gap-2 mb-1">
                        <Wallet className="w-6 h-6 text-primary" />
                        Budgeting Challenge
                    </CardTitle>
                    <CardDescription>
                        Make choices to keep your balance positive through the month.
                    </CardDescription>
                </div>
                <Button variant="ghost" size="sm" onClick={() => router.push('/games')} className="shrink-0">
                    <ArrowLeft className="mr-2"/>
                    Back to Games
                </Button>
            </div>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="space-y-2 text-center">
                <p className="text-sm text-muted-foreground">Your Balance</p>
                <p className={`text-4xl font-bold ${balance < 0 ? 'text-destructive' : 'text-primary'}`}>
                    ${balance.toFixed(2)}
                </p>
            </div>
            <Progress value={progress} />
             <div className="min-h-[120px] flex items-center justify-center p-4 bg-muted/50 rounded-lg">
                {renderGameState()}
            </div>
        </CardContent>
         <CardFooter>
            {gameState !== 'playing' && (
                <Button onClick={restartGame} className="w-full">
                    <Repeat className="mr-2" />
                    Play Again
                </Button>
            )}
        </CardFooter>
      </Card>
    </div>
  );
}
