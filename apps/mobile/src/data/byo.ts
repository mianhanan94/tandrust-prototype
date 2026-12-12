// "Build your own" sample template, from the prototype's BYO data.
// In the real app each store sets up its own template (D-022, brief 011).

import type { StoreId } from './tandrust';

/** The store that offers build-your-own in the sample data (as in the prototype). */
export const BYO_STORE: StoreId = 'g1';

export const BYO_BASES = [
  { name: 'Orange juice', price: 150, kcal: 90 },
  { name: 'Apple juice', price: 140, kcal: 80 },
  { name: 'Coconut water', price: 160, kcal: 45 },
  { name: 'Milk', price: 150, kcal: 120 },
] as const;

export const BYO_FRUITS = [
  { name: 'Banana', price: 40, kcal: 55 },
  { name: 'Mango', price: 60, kcal: 80 },
  { name: 'Strawberry', price: 50, kcal: 25 },
  { name: 'Spinach', price: 30, kcal: 10 },
  { name: 'Dates', price: 50, kcal: 60 },
] as const;

export const BYO_BOOSTS = [
  { name: 'None', price: 0, kcal: 0 },
  { name: 'Chia seeds', price: 40, kcal: 30 },
  { name: 'Protein scoop', price: 120, kcal: 100 },
] as const;

export const MAX_FRUITS = 3;
export const MIN_FRUITS = 1;

export type ByoSelection = {
  /** index into BYO_BASES */
  base: number;
  /** indexes into BYO_FRUITS, in the order picked */
  fruits: number[];
  /** index into BYO_BOOSTS; 0 = none */
  boost: number;
};

export const defaultByo = (): ByoSelection => ({ base: 0, fruits: [0], boost: 0 });

export function byoTotals(b: ByoSelection) {
  const parts = [BYO_BASES[b.base], ...b.fruits.map((i) => BYO_FRUITS[i]), BYO_BOOSTS[b.boost]];
  return {
    price: parts.reduce((n, p) => n + p.price, 0),
    kcal: parts.reduce((n, p) => n + p.kcal, 0),
  };
}

/** Plain-English line for the store, e.g. "Orange juice with banana, mango and chia seeds". */
export function byoLine(b: ByoSelection): string {
  const fruits = b.fruits.map((i) => BYO_FRUITS[i].name.toLowerCase()).join(', ');
  return `${BYO_BASES[b.base].name} with ${fruits}${b.boost ? ' and ' + BYO_BOOSTS[b.boost].name.toLowerCase() : ''}`;
}

/** Line the store sees on the order ticket. */
export const byoTicketLine = (b: ByoSelection) => `Custom juice: ${byoLine(b)}`;

/** Validation errors; an empty list means the blend can be added to the cart. */
export function byoErrors(b: ByoSelection): string[] {
  const e: string[] = [];
  if (b.fruits.length < MIN_FRUITS) e.push(`Pick at least ${MIN_FRUITS} fruit.`);
  if (b.fruits.length > MAX_FRUITS) e.push(`Pick up to ${MAX_FRUITS} fruits.`);
  return e;
}
