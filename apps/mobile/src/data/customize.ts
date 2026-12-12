// Customization options and the price/nutrition preview, ported from the
// prototype's calc() and line(). Sample rules only: the real engine is brief 008
// (shared package + database RPC that decides the saved price).

import type { Juice } from './tandrust';

export const SUGAR_LEVELS = [
  { name: 'No sugar', tsp: '0 tsp' },
  { name: 'Less', tsp: '1 tsp' },
  { name: 'Regular', tsp: '2 tsp' },
  { name: 'Extra', tsp: '3 tsp' },
] as const;

export const SIZES = [
  { name: 'Small', factor: 0.8, priceDelta: -50 },
  { name: 'Medium', factor: 1, priceDelta: 0 },
  { name: 'Large', factor: 1.3, priceDelta: 100 },
] as const;

export const EXTRAS = [
  { id: 'chia', name: 'Chia seeds', priceDelta: 40, kcal: 30, protein: 1, addedSugar: 0 },
  { id: 'prot', name: 'Protein scoop', priceDelta: 120, kcal: 100, protein: 15, addedSugar: 0 },
  { id: 'honey', name: 'Honey (1 tsp)', priceDelta: 30, kcal: 21, protein: 0, addedSugar: 6 },
] as const;

export type ExtraId = (typeof EXTRAS)[number]['id'];

export type Selection = {
  /** index into SUGAR_LEVELS */
  sugar: number;
  /** index into SIZES */
  size: number;
  /** count of the juice's main unit (bananas, oranges...) */
  units: number;
  extras: ExtraId[];
};

/** Added sugar per sugar level, grams (1 tsp is about 4 g, D-023). */
const G_PER_LEVEL = 4;
/** kcal per sugar level (4 g sugar). */
const KCAL_PER_LEVEL = 16;
/** Price per extra unit above the default, whole PKR. */
const PRICE_PER_UNIT = 30;
/** How many units above the default a customer may add. */
export const MAX_EXTRA_UNITS = 3;

export const defaultSelection = (j: Juice): Selection => ({
  sugar: j.defaultSugar,
  size: 1,
  units: j.defaultUnits,
  extras: [],
});

export const unitBounds = (j: Juice) => ({ min: 1, max: j.defaultUnits + MAX_EXTRA_UNITS });

export type Totals = { price: number; kcal: number; totalSugar: number; addedSugar: number; protein: number };

export function calc(j: Juice, sel: Selection): Totals {
  const size = SIZES[sel.size];
  const du = sel.units - j.defaultUnits;
  let kcal = j.kcal + du * j.unitKcal + (sel.sugar - j.defaultSugar) * KCAL_PER_LEVEL;
  const natural = j.naturalSugar + du * j.unitSugar;
  let added = sel.sugar * G_PER_LEVEL;
  let protein = j.protein;
  let price = j.price + size.priceDelta + du * PRICE_PER_UNIT;
  for (const id of sel.extras) {
    const e = EXTRAS.find((x) => x.id === id)!;
    kcal += e.kcal;
    protein += e.protein;
    added += e.addedSugar;
    price += e.priceDelta;
  }
  const f = size.factor;
  return {
    price: Math.round(price),
    kcal: Math.round(kcal * f),
    addedSugar: Math.round(added * f),
    totalSugar: Math.round((natural + added) * f),
    protein: Math.round(protein * f),
  };
}

/** Plain-English line the store sees on the order. */
export function ticketLine(j: Juice, sel: Selection): string {
  const sugar = SUGAR_LEVELS[sel.sugar].name;
  const extras = sel.extras.map((id) => EXTRAS.find((x) => x.id === id)!);
  // The sugar level is table sugar only. With honey the drink still has added sugar,
  // so the ticket must not say "No sugar" (D-033).
  const sweetAddOn = extras.some((e) => e.addedSugar > 0);
  const sugarText = sugar !== 'No sugar' ? `${sugar} sugar` : sweetAddOn ? 'No table sugar' : 'No sugar';
  const names = extras.map((e) => e.name.toLowerCase());
  return (
    `${j.name} (${SIZES[sel.size].name}), ${sugarText}, ` +
    `${sel.units} ${j.unit.toLowerCase()}` +
    (names.length ? `, with ${names.join(' and ')}` : '')
  );
}
