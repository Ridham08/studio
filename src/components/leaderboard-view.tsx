'use client';

import { useUser } from '@/context/user-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Award } from 'lucide-react';

const FAKE_LEADERBOARD_DATA = [
  { name: 'FinTechPro', xp: 12500, level: 8 },
  { name: 'CryptoKid', xp: 11200, level: 8 },
  { name: 'SavingsSavvy', xp: 9800, level: 7 },
  { name: 'BudgetBoss', xp: 8100, level: 7 },
  { name: 'You', xp: 0, level: 1 }, // This will be replaced
  { name: 'InvestorInTraining', xp: 4500, level: 6 },
  { name: 'MulaMaster', xp: 2300, level: 5 },
  { name: 'PennyPincher', xp: 1200, level: 4 },
  { name: 'NewbieNester', xp: 550, level: 3 },
  { name: 'DollarDreamer', xp: 150, level: 2 },
].sort((a, b) => b.xp - a.xp);


export function LeaderboardView() {
    const { xp, level } = useUser();

    // Replace placeholder 'You' with actual user data and re-sort
    const leaderboardData = FAKE_LEADERBOARD_DATA.map(user => 
        user.name === 'You' ? { name: 'You', xp, level } : user
    ).sort((a, b) => b.xp - a.xp);

    const userRank = leaderboardData.findIndex(user => user.name === 'You') + 1;

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="text-center">
        <h2 className="text-3xl font-bold font-headline tracking-tight text-primary">
          Leaderboard
        </h2>
        <p className="text-muted-foreground">See how you stack up against other VestEd users!</p>
      </div>

      <div className='relative flex-grow'>
        <div className="absolute inset-0 overflow-y-auto">
            <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Trophy className="text-yellow-500" />
                    Top Financial Minds
                </CardTitle>
                </CardHeader>
                <CardContent>
                <div className="space-y-4">
                    {leaderboardData.map((user, index) => {
                    const rank = index + 1;
                    const isCurrentUser = user.name === 'You';
                    
                    let rankIcon;
                    if (rank === 1) rankIcon = <Trophy className="text-yellow-400 w-5 h-5" />;
                    else if (rank === 2) rankIcon = <Trophy className="text-gray-400 w-5 h-5" />;
                    else if (rank === 3) rankIcon = <Trophy className="text-orange-400 w-5 h-5" />;
                    else rankIcon = <span className="font-bold text-muted-foreground w-5 text-center">{rank}</span>

                    return (
                        <div
                        key={user.name}
                        className={`flex items-center p-3 rounded-lg ${isCurrentUser ? 'bg-primary/10 border-primary/20 border' : ''}`}
                        >
                        <div className="w-8">{rankIcon}</div>
                        <div className="flex-1 font-semibold text-lg ml-4">{user.name}</div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                                <Award className="h-4 w-4 text-accent" />
                                <span>Level {user.level}</span>
                            </div>
                            <div className="font-bold text-primary w-24 text-right">{user.xp.toLocaleString()} XP</div>
                        </div>
                        </div>
                    );
                    })}
                </div>
                </CardContent>
            </Card>
        </div>
      </div>

      <Card className="bg-primary text-primary-foreground sticky bottom-20">
        <CardContent className="p-4 flex items-center justify-between">
            <div className='flex items-center gap-4'>
                <div className="font-bold text-2xl w-10 text-center">{userRank}</div>
                <div className='text-xl font-semibold'>Your Ranking</div>
            </div>
            <div className="text-lg font-bold">{xp.toLocaleString()} XP</div>
        </CardContent>
      </Card>
    </div>
  );
}
