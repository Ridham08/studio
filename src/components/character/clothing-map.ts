import * as Items from './clothing-items';
import type { ComponentType, SVGProps } from 'react';

export const CLOTHING_MAP: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  // Hats
  beanie: Items.Beanie,
  'top-hat': Items.TopHat,
  crown: Items.Crown,
  // Shirts
  'green-tee': Items.GreenTee,
  'business-suit': Items.BusinessSuit,
  hoodie: Items.Hoodie,
  // Shoes
  sneakers: Items.Sneakers,
  'leather-shoes': Items.LeatherShoes,
  boots: Items.Boots,
  // Accessories
  microphone: Items.Microphone,
  'money-bag': Items.MoneyBag,
  diamond: Items.Diamond,
};
