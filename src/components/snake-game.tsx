'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useUser } from '@/context/user-context';
import { ArrowLeft, Repeat, DollarSign, Award } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { CoinIcon } from './icons/coin-icon';

const GRID_SIZE = 20;
const TILE_SIZE = 20; // in pixels
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_FOOD = { x: 15, y: 15 };
const INITIAL_SPEED = 200; // ms

const getRandomCoordinate = (snake: {x: number, y: number}[]) => {
  let newFoodPosition;
  do {
    newFoodPosition = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (snake.some(segment => segment.x === newFoodPosition.x && segment.y === newFoodPosition.y));
  return newFoodPosition;
};

export function SnakeGame() {
  const router = useRouter();
  const { addXp } = useUser();
  const { toast } = useToast();
  
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState(INITIAL_FOOD);
  const [direction, setDirection] = useState<'UP' | 'DOWN' | 'LEFT' | 'RIGHT'>('RIGHT');
  const [speed, setSpeed] = useState<number | null>(null);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    // Ensure random food position is set only on the client after initial render
    setFood(getRandomCoordinate(INITIAL_SNAKE));
  }, []); // Empty dependency array means this runs once on mount.

  const startGame = () => {
    const startSnake = INITIAL_SNAKE;
    setSnake(startSnake);
    setFood(getRandomCoordinate(startSnake));
    setDirection('RIGHT');
    setIsGameOver(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        setDirection(prev => prev !== 'DOWN' ? 'UP' : prev);
        break;
      case 'ArrowDown':
        setDirection(prev => prev !== 'UP' ? 'DOWN' : prev);
        break;
      case 'ArrowLeft':
        setDirection(prev => prev !== 'RIGHT' ? 'LEFT' : prev);
        break;
      case 'ArrowRight':
        setDirection(prev => prev !== 'LEFT' ? 'RIGHT' : prev);
        break;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  const gameLoop = useCallback(() => {
    const newSnake = [...snake];
    const head = { ...newSnake[0] };

    switch (direction) {
      case 'UP': head.y -= 1; break;
      case 'DOWN': head.y += 1; break;
      case 'LEFT': head.x -= 1; break;
      case 'RIGHT': head.x += 1; break;
    }

    // Wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      setIsGameOver(true);
      setSpeed(null);
      return;
    }

    // Self collision
    for (let i = 1; i < newSnake.length; i++) {
      if (head.x === newSnake[i].x && head.y === newSnake[i].y) {
        setIsGameOver(true);
        setSpeed(null);
        return;
      }
    }

    newSnake.unshift(head);

    // Food collision
    if (head.x === food.x && head.y === food.y) {
      setScore(s => s + 10);
      setFood(getRandomCoordinate(newSnake));
      setSpeed(s => Math.max(50, (s || INITIAL_SPEED) * 0.95)); // Increase speed
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, direction, food]);

  useEffect(() => {
    if (speed === null) return;
    const interval = setInterval(gameLoop, speed);
    return () => clearInterval(interval);
  }, [snake, speed, gameLoop]);

  const handleGameOver = useCallback(() => {
    if(score > 0) {
        addXp(score, true);
        toast({
            title: "Game Over!",
            description: `You collected ${score / 10} coins and earned ${score} XP.`,
            action: (
              <div className="p-2 rounded-full bg-accent text-accent-foreground">
                <Award className="h-5 w-5" />
              </div>
            ),
        });
    } else {
        toast({
            title: "Game Over!",
            description: `Your score was ${score}. Better luck next time!`,
        });
    }
  }, [addXp, score, toast]);

  useEffect(() => {
      if(isGameOver) {
          handleGameOver();
      }
  }, [isGameOver, handleGameOver])

  return (
    <div className="flex justify-center items-center h-full p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <CardTitle className="text-2xl flex items-center gap-2 mb-1">
                <DollarSign className="w-6 h-6 text-primary" />
                Coin Collector
              </CardTitle>
              <CardDescription>
                Collect the coins, but don't crash! Use arrow keys to move.
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => router.push('/games')} className="shrink-0">
              <ArrowLeft className="mr-2" />
              Back to Games
            </Button>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <div className="flex justify-between w-full font-bold text-lg">
              <span>Score: {score}</span>
              <span className="text-primary">XP: +{score}</span>
          </div>
          <div
            className="bg-muted/50 rounded-md border-2 border-border"
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${GRID_SIZE}, ${TILE_SIZE}px)`,
              gridTemplateRows: `repeat(${GRID_SIZE}, ${TILE_SIZE}px)`,
              width: `${GRID_SIZE * TILE_SIZE}px`,
              height: `${GRID_SIZE * TILE_SIZE}px`,
            }}
          >
            {snake.map((segment, index) => (
              <div
                key={index}
                className="bg-primary rounded-sm"
                style={{ gridColumn: segment.x + 1, gridRow: segment.y + 1 }}
              />
            ))}
            <div
              className="flex items-center justify-center text-yellow-500"
              style={{ gridColumn: food.x + 1, gridRow: food.y + 1 }}
            >
                <CoinIcon className="w-5 h-5" />
            </div>
             {isGameOver && (
                <div 
                    className="col-span-full row-span-full bg-black/50 text-white flex flex-col justify-center items-center gap-4 rounded-md"
                    style={{gridColumn: `1 / ${GRID_SIZE + 1}`, gridRow: `1 / ${GRID_SIZE + 1}`}}
                >
                    <h3 className="text-3xl font-bold">Game Over</h3>
                    <p>Your final score is {score}.</p>
                    <Button onClick={startGame}>
                        <Repeat className="mr-2" /> Play Again
                    </Button>
                </div>
            )}
            {speed === null && !isGameOver && (
                 <div 
                    className="col-span-full row-span-full bg-black/50 text-white flex flex-col justify-center items-center gap-4 rounded-md"
                    style={{gridColumn: `1 / ${GRID_SIZE + 1}`, gridRow: `1 / ${GRID_SIZE + 1}`}}
                >
                    <Button onClick={startGame}>Start Game</Button>
                 </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
