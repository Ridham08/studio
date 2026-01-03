'use client';
import type { EquippedItems } from '@/lib/types';
import { PigBody } from './character/pig-body';
import { CLOTHING_MAP } from './character/clothing-map';

interface CharacterDisplayProps {
  equippedItems: EquippedItems;
}

export function CharacterDisplay({ equippedItems }: CharacterDisplayProps) {
  const Hat = equippedItems.hat ? CLOTHING_MAP[equippedItems.hat] : null;
  const Shirt = equippedItems.shirt ? CLOTHING_MAP[equippedItems.shirt] : null;
  const Shoes = equippedItems.shoes ? CLOTHING_MAP[equippedItems.shoes] : null;
  const Accessory = equippedItems.accessory
    ? CLOTHING_MAP[equippedItems.accessory]
    : null;

  return (
    <div className="relative w-64 h-80" aria-label="Character Chubbs the pig">
      <PigBody className="absolute inset-0 w-full h-full" />
      {Shirt && <Shirt className="absolute inset-0 w-full h-full" />}
      {Shoes && <Shoes className="absolute inset-0 w-full h-full" />}
      {Hat && <Hat className="absolute inset-0 w-full h-full" />}
      {Accessory && <Accessory className="absolute inset-0 w-full h-full" />}
    </div>
  );
}
