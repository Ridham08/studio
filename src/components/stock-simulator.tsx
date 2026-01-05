'use client';
import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Banknote, Briefcase, Plus, Minus, ArrowUp, ArrowDown } from 'lucide-react';

type Stock = {
  symbol: string;
  name: string;
  price: number;
  history: { time: number; price: number }[];
  volatility: number;
  trend: number;
};

const INITIAL_STOCKS: Omit<Stock, 'history' | 'price'>[] = [
  { symbol: 'PIG', name: 'Piggy Bank Inc.', volatility: 0.2, trend: 0.05 },
  { symbol: 'FARM', name: 'Green Acres', volatility: 0.4, trend: -0.02 },
  { symbol: 'EDU', name: 'LearnCo', volatility: 0.6, trend: 0.1 },
  { symbol: 'TECH', name: 'Gadgetz', volatility: 0.8, trend: 0.15 },
];

const STARTING_CASH = 10000;

export function StockSimulator() {
  const router = useRouter();
  const { toast } = useToast();
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [cash, setCash] = useState(STARTING_CASH);
  const [portfolio, setPortfolio] = useState<Record<string, number>>({});
  const [day, setDay] = useState(0);
  const [tradeAmounts, setTradeAmounts] = useState<Record<string, string>>({});

  useEffect(() => {
    // Initialize stocks on client
    setStocks(
      INITIAL_STOCKS.map(s => {
        const price = 50 + Math.random() * 100;
        return {
          ...s,
          price,
          history: [{ time: 0, price }],
        };
      })
    );
  }, []);

  const portfolioValue = useMemo(() => {
    return Object.entries(portfolio).reduce((total, [symbol, shares]) => {
      const stock = stocks.find(s => s.symbol === symbol);
      return total + (stock ? stock.price * shares : 0);
    }, 0);
  }, [portfolio, stocks]);

  const nextDay = () => {
    setDay(d => d + 1);
    setStocks(prevStocks =>
      prevStocks.map(stock => {
        const change =
          (Math.random() - 0.5) * stock.volatility + stock.trend / 2;
        const newPrice = Math.max(1, stock.price * (1 + change));
        return {
          ...stock,
          price: newPrice,
          history: [...stock.history, { time: day + 1, price: newPrice }].slice(-30), // keep last 30 days
        };
      })
    );
  };
  
  const handleAmountChange = (symbol: string, value: string) => {
    setTradeAmounts(prev => ({ ...prev, [symbol]: value }));
  };

  const buyStock = (symbol: string) => {
    const amount = parseInt(tradeAmounts[symbol] || '1', 10);
    const stock = stocks.find(s => s.symbol === symbol);
    if (!stock || !amount || amount <= 0) return;
    const cost = stock.price * amount;
    if (cash >= cost) {
      setCash(c => c - cost);
      setPortfolio(p => ({
        ...p,
        [symbol]: (p[symbol] || 0) + amount,
      }));
      toast({
        title: 'Purchase Successful',
        description: `Bought ${amount} share(s) of ${symbol} for $${cost.toFixed(2)}.`,
      });
    } else {
      toast({
        title: 'Insufficient Funds',
        description: 'You do not have enough cash to make this purchase.',
        variant: 'destructive',
      });
    }
  };

  const sellStock = (symbol: string) => {
    const amount = parseInt(tradeAmounts[symbol] || '1', 10);
    const stock = stocks.find(s => s.symbol === symbol);
    if (!stock || !amount || amount <= 0 || (portfolio[symbol] || 0) < amount) {
       toast({
        title: 'Invalid Sale',
        description: `You do not own enough shares of ${symbol} to sell ${amount}.`,
        variant: 'destructive',
      });
      return;
    }
    const earnings = stock.price * amount;
    setCash(c => c + earnings);
    setPortfolio(p => ({
      ...p,
      [symbol]: p[symbol] - amount,
    }));
     toast({
        title: 'Sale Successful',
        description: `Sold ${amount} share(s) of ${symbol} for $${earnings.toFixed(2)}.`,
      });
  };

  return (
    <div className="flex justify-center items-start h-full p-4">
      <div className="w-full max-w-6xl space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h2 className="text-3xl font-bold font-headline tracking-tight text-primary">
              Stock Simulator
            </h2>
            <p className="text-muted-foreground">
              Buy and sell stocks to grow your portfolio. Day: {day}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push('/games')}
            className="shrink-0"
          >
            <ArrowLeft className="mr-2" />
            Back to Games
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
            <Card className='lg:col-span-1'>
                <CardHeader>
                    <CardTitle className='flex items-center gap-2'><Briefcase/> Your Portfolio</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className='space-y-1'>
                        <p className='text-sm text-muted-foreground'>Total Value</p>
                        <p className='text-3xl font-bold'>${(cash + portfolioValue).toFixed(2)}</p>
                    </div>
                     <div className='space-y-1'>
                        <p className='text-sm text-muted-foreground flex items-center gap-2'><Banknote/> Cash</p>
                        <p className='text-xl font-semibold'>${cash.toFixed(2)}</p>
                    </div>
                     <div className='space-y-2'>
                        <p className='text-sm text-muted-foreground'>Holdings</p>
                        {Object.keys(portfolio).filter(key => portfolio[key] > 0).length > 0 ? (
                           Object.entries(portfolio).map(([symbol, shares]) => {
                                if (shares === 0) return null;
                                const stock = stocks.find(s => s.symbol === symbol);
                                const value = stock ? stock.price * shares : 0;
                                return (
                                    <div key={symbol} className='text-sm flex justify-between items-center bg-muted/50 p-2 rounded-md'>
                                        <div>
                                            <p className='font-bold'>{symbol}</p>
                                            <p>{shares} shares</p>
                                        </div>
                                        <p className='font-semibold'>${value.toFixed(2)}</p>
                                    </div>
                                )
                           })
                        ): (
                            <p className='text-sm text-center text-muted-foreground py-4'>You don't own any stocks yet.</p>
                        )}
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={nextDay} className='w-full'>Next Day</Button>
                </CardFooter>
            </Card>

            <div className='lg:col-span-2 space-y-4'>
                {stocks.map(stock => {
                    const priceDiff = stock.history.length > 1 ? stock.price - stock.history[stock.history.length-2].price : 0;
                    return (
                        <Card key={stock.symbol}>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="flex items-center gap-2">{stock.name} <span className="text-sm text-muted-foreground font-mono">{stock.symbol}</span></CardTitle>
                                        <div className='flex items-baseline gap-2'>
                                            <p className="text-2xl font-bold">${stock.price.toFixed(2)}</p>
                                            <p className={`text-sm font-semibold flex items-center ${priceDiff >= 0 ? 'text-green-600' : 'text-destructive'}`}>
                                                {priceDiff >= 0 ? <ArrowUp size={16}/> : <ArrowDown size={16} />}
                                                ${Math.abs(priceDiff).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Input 
                                            type="number" 
                                            className="w-20 h-9" 
                                            placeholder="1"
                                            value={tradeAmounts[stock.symbol] || ''}
                                            onChange={(e) => handleAmountChange(stock.symbol, e.target.value)}
                                            min="1"
                                        />
                                        <Button size="sm" variant="outline" onClick={() => sellStock(stock.symbol)}><Minus/> Sell</Button>
                                        <Button size="sm" onClick={() => buyStock(stock.symbol)}><Plus/> Buy</Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className='h-24 w-full'>
                                <ResponsiveContainer>
                                    <LineChart data={stock.history} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                        <Line type="monotone" dataKey="price" stroke="#8884d8" strokeWidth={2} dot={false} />
                                        <XAxis dataKey="time" hide/>
                                        <YAxis domain={['dataMin', 'dataMax']} hide/>
                                        <Tooltip 
                                           contentStyle={{
                                                backgroundColor: 'hsl(var(--background))',
                                                border: '1px solid hsl(var(--border))',
                                                borderRadius: 'var(--radius)',
                                            }}
                                            labelStyle={{ fontWeight: 'bold' }}
                                            formatter={(value:number) => [`$${value.toFixed(2)}`, 'Price']}
                                            labelFormatter={(label) => `Day ${label}`}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </div>
      </div>
    </div>
  );
}
