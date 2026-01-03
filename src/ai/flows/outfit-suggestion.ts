'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting outfit combinations
 * for the pig character in the VestEd app, providing users with personalized
 * and fun character customization options.
 *
 * - suggestOutfit - A function that returns an outfit suggestion for the pig character.
 * - OutfitSuggestionInput - The input type for the suggestOutfit function.
 * - OutfitSuggestionOutput - The return type for the suggestOutfit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OutfitSuggestionInputSchema = z.object({
  level: z.number().describe('The current level of the user.'),
  unlockedShirts: z.array(z.string()).describe('The list of unlocked shirt items.'),
  unlockedShoes: z.array(z.string()).describe('The list of unlocked shoe items.'),
  unlockedHats: z.array(z.string()).describe('The list of unlocked hat items.'),
  unlockedAccessories: z.array(z.string()).describe('The list of unlocked accessory items.'),
});
export type OutfitSuggestionInput = z.infer<typeof OutfitSuggestionInputSchema>;

const OutfitSuggestionOutputSchema = z.object({
  shirt: z.string().describe('The suggested shirt item.'),
  shoes: z.string().describe('The suggested shoes item.'),
  hat: z.string().describe('The suggested hat item.'),
  accessory: z.string().describe('The suggested accessory item.'),
});
export type OutfitSuggestionOutput = z.infer<typeof OutfitSuggestionOutputSchema>;

export async function suggestOutfit(input: OutfitSuggestionInput): Promise<OutfitSuggestionOutput> {
  return suggestOutfitFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOutfitPrompt',
  input: {schema: OutfitSuggestionInputSchema},
  output: {schema: OutfitSuggestionOutputSchema},
  prompt: `You are a personal stylist for Chubbs, the pig. Given the user's current level of {{{level}}} and the unlocked items they have, suggest a fun outfit combination consisting of a shirt, shoes, hat and accessory. Only suggest items from the available lists.

Unlocked Shirts: {{#each unlockedShirts}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Unlocked Shoes: {{#each unlockedShoes}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Unlocked Hats: {{#each unlockedHats}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Unlocked Accessories: {{#each unlockedAccessories}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Output a JSON object with the suggested shirt, shoes, hat, and accessory.
`,
});

const suggestOutfitFlow = ai.defineFlow(
  {
    name: 'suggestOutfitFlow',
    inputSchema: OutfitSuggestionInputSchema,
    outputSchema: OutfitSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
