'use server';

import { suggestOutfit, type OutfitSuggestionInput } from '@/ai/flows/outfit-suggestion';
import { ALL_ITEMS } from '@/lib/data';
import type { EquippedItems } from '@/lib/types';

export async function getOutfitSuggestion(
  input: OutfitSuggestionInput
): Promise<EquippedItems | { error: string }> {
  try {
    const suggestion = await suggestOutfit(input);
    
    if (!suggestion.hat || !suggestion.shirt || !suggestion.shoes || !suggestion.accessory) {
        throw new Error("AI failed to suggest a full outfit.");
    }

    const findItemId = (itemName: string, type: 'hat' | 'shirt' | 'shoes' | 'accessory') => {
        const item = ALL_ITEMS.find(i => i.name === itemName && i.type === type);
        return item ? item.id : null;
    }

    const equippedItems: EquippedItems = {
      hat: findItemId(suggestion.hat, 'hat'),
      shirt: findItemId(suggestion.shirt, 'shirt'),
      shoes: findItemId(suggestion.shoes, 'shoes'),
      accessory: findItemId(suggestion.accessory, 'accessory'),
    };
    
    // Ensure all items were found
    if (Object.values(equippedItems).some(id => id === null)) {
        // Fallback if AI hallucinates items not in the list
        const fallbackItems: EquippedItems = {
            hat: input.unlockedHats.length > 0 ? findItemId(input.unlockedHats[0], 'hat') : null,
            shirt: input.unlockedShirts.length > 0 ? findItemId(input.unlockedShirts[0], 'shirt') : null,
            shoes: input.unlockedShoes.length > 0 ? findItemId(input.unlockedShoes[0], 'shoes') : null,
            accessory: input.unlockedAccessories.length > 0 ? findItemId(input.unlockedAccessories[0], 'accessory') : null,
        }
        return fallbackItems;
    }

    return equippedItems;
  } catch (error) {
    console.error('Error getting outfit suggestion:', error);
    return { error: 'Failed to get outfit suggestion.' };
  }
}
