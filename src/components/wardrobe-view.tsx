'use client';

import { useTransition } from 'react';
import { useUser } from '@/context/user-context';
import { getOutfitSuggestion } from '@/app/lib/actions';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader } from 'lucide-react';
import { CharacterDisplay } from '@/components/character-display';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { Item, ItemType } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

export function WardrobeView() {
  const { level, unlockedItems, equippedItems, equipItem, setEquippedItems } = useUser();
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSuggestOutfit = () => {
    startTransition(async () => {
      const unlockedByType = (type: ItemType) =>
        unlockedItems.filter((i) => i.type === type).map((i) => i.name);

      const suggestionInput = {
        level,
        unlockedHats: unlockedByType('hat'),
        unlockedShirts: unlockedByType('shirt'),
        unlockedShoes: unlockedByType('shoes'),
        unlockedAccessories: unlockedByType('accessory'),
      };

      const result = await getOutfitSuggestion(suggestionInput);

      if ('error' in result) {
        toast({
          title: 'Error',
          description: result.error,
          variant: 'destructive',
        });
      } else {
        setEquippedItems(result);
        toast({
          title: 'New Outfit Suggested!',
          description: 'Chubbs has a fresh new look.',
        });
      }
    });
  };

  const itemCategories: ItemType[] = ['hat', 'shirt', 'shoes', 'accessory'];

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-1 flex flex-col items-center gap-6">
        <div className="relative">
          <CharacterDisplay equippedItems={equippedItems} />
        </div>
        <Button onClick={handleSuggestOutfit} disabled={isPending} className="w-full max-w-xs">
          {isPending ? (
            <Loader className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Suggest an Outfit
        </Button>
      </div>

      <div className="md:col-span-2">
        <ScrollArea className="h-[50vh] pr-4">
          <Accordion type="multiple" defaultValue={['shirt']} className="w-full">
            {itemCategories.map((category) => {
              const categoryItems = unlockedItems.filter(
                (item) => item.type === category
              );
              return (
                <AccordionItem value={category} key={category}>
                  <AccordionTrigger className="text-lg capitalize font-headline">
                    {category}s
                  </AccordionTrigger>
                  <AccordionContent>
                    {categoryItems.length > 0 ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {categoryItems.map((item: Item) => (
                          <button
                            key={item.id}
                            onClick={() => equipItem(item)}
                            className={`p-4 rounded-lg border-2 transition-all ${
                              equippedItems[item.type] === item.id
                                ? 'border-primary bg-primary/10'
                                : 'border-transparent hover:border-accent'
                            }`}
                          >
                            <div className="aspect-square bg-muted rounded-md mb-2 flex items-center justify-center text-sm text-muted-foreground">
                              Preview
                            </div>
                            <p className="text-sm font-semibold">{item.name}</p>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-center p-4">
                        No {category}s unlocked yet. Keep learning to earn more!
                      </p>
                    )}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </ScrollArea>
      </div>
    </div>
  );
}
