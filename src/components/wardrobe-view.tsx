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
import { ScrollArea } from './ui/scroll-area';
import { CLOTHING_MAP } from './character/clothing-map';

export function WardrobeView() {
  const { level, unlockedItems, equippedItems, setEquippedItems } = useUser();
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
        <div className="relative w-64 h-80">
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
        <ScrollArea className="h-[60vh] pr-4">
          <Accordion type="multiple" defaultValue={['shirt', 'hat', 'shoes', 'accessory']} className="w-full">
            {itemCategories.map((category) => {
              const categoryItems = unlockedItems.filter(
                (item) => item.type === category
              );
              return (
                <AccordionItem value={category} key={category}>
                  <AccordionTrigger className="text-lg capitalize font-headline">
                    {category === 'shoes' ? 'Shoes' : category.endsWith('s') ? `${category}es` : `${category}s`}
                  </AccordionTrigger>
                  <AccordionContent>
                    {categoryItems.length > 0 ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {categoryItems.map((item: Item) => (
                          <ItemButton key={item.id} item={item} />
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

function ItemButton({ item }: { item: Item }) {
    const { equippedItems, equipItem } = useUser();
    const ItemComponent = CLOTHING_MAP[item.id];
    const isEquipped = equippedItems[item.type] === item.id;
  
    return (
      <button
        onClick={() => equipItem(item)}
        className={`p-2 rounded-lg border-2 transition-all flex flex-col items-center text-center ${
          isEquipped
            ? 'border-primary bg-primary/10'
            : 'border-transparent hover:border-accent bg-card'
        }`}
      >
        <div className="aspect-square w-20 h-20 bg-muted rounded-md mb-2 flex items-center justify-center relative overflow-hidden">
           {ItemComponent && <ItemComponent className="absolute inset-0 w-full h-full scale-[2.5] origin-bottom" />}
        </div>
        <p className="text-xs font-semibold">{item.name}</p>
      </button>
    );
  }
