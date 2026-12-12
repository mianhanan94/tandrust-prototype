// Customization options and the price/nutrition preview. Sample rules only: the
// real engine is brief 008 (shared package + database RPC that decides the saved price).
//
// One rule: the ticket and the nutrition describe the same drink (D-019, review 2026-12-13).
// - Scales with size: the liquid base (juice, milk) and the sugar level.
//   Sugar is shown and ticketed in teaspoons for the chosen size, and grams come from those teaspoons.
// - Does not scale: add-ons (honey, chia, protein scoop) are a fixed amount.
// - Countable units (bananas, oranges) are a whole number per size, set by the store
//   (Juice.unitsBySize), and the ticket shows that number.

import type { Juice } from './tandrust';

export const SUGAR_LEVELS = [
  { name: 'No sugar', tsp: 0 },
  { name: 'Less', tsp: 1 },
  { name: 'Regular', tsp: 2 },
  { name: 'Extra', tsp: 3 },
] as const;

/** Medium is the size the menu numbers are written for. Sample volumes until the store confirms its cups. */
const MEDIUM_ML = 350;

export const SIZES = [
  { name: 'Small', ml: 280, priceDelta: -50 },
  { name: 'Medium', ml: MEDIUM_ML, priceDelta: 0 },
  { name: 'Large', ml: 450, priceDelta: 100 },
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

/** Table sugar, grams per teaspoon (D-023: 1 tsp is about 4 g). */
const G_PER_TSP = 4;
/** Sugar has about 4 kcal per gram. */
const KCAL_PER_G_SUGAR = 4;
/** Price per unit above the size's default, whole PKR. */
export const PRICE_PER_UNIT = 30;
/** How many units above the size's default a customer may add. */
export const MAX_EXTRA_UNITS = 3;
/** D-023: never more than 4 teaspoons of table sugar in one drink. */
export const MAX_TSP = 4;

/** How much the liquid base grows or shrinks for a size (Medium = 1). */
export const sizeFactor = (size: number) => SIZES[size].ml / MEDIUM_ML;

/** Teaspoons of table sugar for a level in a size, rounded to the nearest half teaspoon. */
export function sugarTsp(level: number, size: number): number {
  const tsp = Math.round(SUGAR_LEVELS[level].tsp * sizeFactor(size) * 2) / 2;
  return Math.min(tsp, MAX_TSP);
}

/** "2½ tsp", "1 tsp", "0 tsp". */
export function formatTsp(tsp: number): string {
  const whole = Math.floor(tsp);
  const half = tsp - whole >= 0.5;
  return `${whole || !half ? whole : ''}${half ? '½' : ''} tsp`;
}

export const defaultUnits = (j: Juice, size: number) => j.unitsBySize[size];

export const defaultSelection = (j: Juice): Selection => ({
  sugar: j.defaultSugar,
  size: 1,
  units: defaultUnits(j, 1),
  extras: [],
});

export const unitBounds = (j: Juice, size: number) => ({ min: 1, max: defaultUnits(j, size) + MAX_EXTRA_UNITS });

/**
 * Changes the size and keeps the customer's extra (or fewer) units on top of the
 * new size's default, e.g. "one extra banana" stays one extra.
 */
export function changeSize(j: Juice, sel: Selection, size: number): Selection {
  const extra = sel.units - defaultUnits(j, sel.size);
  const { min, max } = unitBounds(j, size);
  return { ...sel, size, units: Math.min(max, Math.max(min, defaultUnits(j, size) + extra)) };
}

export type Totals = { price: number; kcal: number; totalSugar: number; addedSugar: number; protein: number };

export function calc(j: Juice, sel: Selection): Totals {
  const f = sizeFactor(sel.size);
  const medUnits = defaultUnits(j, 1);
  const medSugarG = SUGAR_LEVELS[j.defaultSugar].tsp * G_PER_TSP;

  // The menu numbers are the Medium default recipe. Take the units and the
  // table sugar out of them to get the liquid base, which scales with size.
  const baseKcal = j.kcal - medUnits * j.unitKcal - medSugarG * KCAL_PER_G_SUGAR;
  const baseSugar = j.naturalSugar - medUnits * j.unitSugar;

  const tableSugarG = sugarTsp(sel.sugar, sel.size) * G_PER_TSP;
  let kcal = baseKcal * f + sel.units * j.unitKcal + tableSugarG * KCAL_PER_G_SUGAR;
  const natural = baseSugar * f + sel.units * j.unitSugar;
  let added = tableSugarG;
  let protein = j.protein * f;
  let price = j.price + SIZES[sel.size].priceDelta + (sel.units - defaultUnits(j, sel.size)) * PRICE_PER_UNIT;

  for (const id of sel.extras) {
    const e = EXTRAS.find((x) => x.id === id)!;
    kcal += e.kcal;
    protein += e.protein;
    added += e.addedSugar;
    price += e.priceDelta;
  }

  return {
    price: Math.round(price),
    kcal: Math.round(kcal),
    addedSugar: Math.round(added),
    totalSugar: Math.round(natural + added),
    protein: Math.round(protein),
  };
}

/** Plain-English line the store sees on the order. Quantities match calc(). */
export function ticketLine(j: Juice, sel: Selection): string {
  const level = SUGAR_LEVELS[sel.sugar];
  const extras = sel.extras.map((id) => EXTRAS.find((x) => x.id === id)!);
  // The sugar level is table sugar only. With honey the drink still has added sugar,
  // so the ticket must not say "No sugar" (D-033).
  const sweetAddOn = extras.some((e) => e.addedSugar > 0);
  const sugarText =
    level.tsp > 0
      ? `${level.name} sugar (${formatTsp(sugarTsp(sel.sugar, sel.size))})`
      : sweetAddOn
        ? 'No table sugar'
        : 'No sugar';
  const names = extras.map((e) => e.name.toLowerCase());
  return (
    `${j.name} (${SIZES[sel.size].name}), ${sugarText}, ` +
    `${sel.units} ${j.unit.toLowerCase()}` +
    (names.length ? `, with ${names.join(' and ')}` : '')
  );
}
