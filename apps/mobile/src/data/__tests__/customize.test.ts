import {
  EXTRAS,
  MAX_TSP,
  SIZES,
  SUGAR_LEVELS,
  calc,
  changeSize,
  defaultSelection,
  formatTsp,
  sugarTsp,
  ticketLine,
  unitBounds,
  type Selection,
} from '../customize';
import { JUICES, type Juice } from '../tandrust';

const juice = (id: number): Juice => JUICES.find((j) => j.id === id)!;
// Rs 350, 390 kcal, 40 g natural sugar, 10 g protein; 2 bananas (S, M) or 3 (L); Regular sugar.
// Liquid base (milk) = 390 - 2 x 105 - 8 g sugar x 4 = 148 kcal, 12 g natural sugar.
const BANANA_SHAKE = juice(1);
const ORANGE = juice(2); // Rs 220, 112 kcal, 21 g natural sugar, 2 / 3 / 4 oranges, no added sugar
const DATES = juice(7); // 3 / 4 / 5 dates

describe('calc, Medium (the menu numbers)', () => {
  it('returns the menu numbers for the default recipe', () => {
    expect(calc(BANANA_SHAKE, defaultSelection(BANANA_SHAKE))).toEqual({
      price: 350,
      kcal: 390,
      totalSugar: 48, // 40 natural + 8 added (Regular = 2 tsp)
      addedSugar: 8,
      protein: 10,
    });
  });

  it.each<[string, Partial<Selection>, Partial<ReturnType<typeof calc>>]>([
    ['one extra banana adds Rs 30 and the banana', { units: 3 }, { price: 380, kcal: 495, totalSugar: 62 }],
    ['one banana less takes Rs 30 off', { units: 1 }, { price: 320, kcal: 285 }],
    ['no sugar removes added sugar only', { sugar: 0 }, { addedSugar: 0, totalSugar: 40, kcal: 358 }],
    ['extra sugar is 3 tsp, 12 g', { sugar: 3 }, { addedSugar: 12, totalSugar: 52 }],
    ['protein scoop adds price and protein', { extras: ['prot'] }, { price: 470, protein: 25, kcal: 490 }],
    ['honey counts as added sugar', { extras: ['honey'] }, { addedSugar: 14, totalSugar: 54, price: 380 }],
  ])('%s', (_name, change, expected) => {
    const sel = { ...defaultSelection(BANANA_SHAKE), ...change };
    expect(calc(BANANA_SHAKE, sel)).toMatchObject(expected);
  });

  it('keeps natural sugar when "No sugar" is picked (D-033)', () => {
    const n = calc(BANANA_SHAKE, { ...defaultSelection(BANANA_SHAKE), sugar: 0 });
    expect(n.addedSugar).toBe(0);
    expect(n.totalSugar).toBeGreaterThan(0);
  });
});

describe('calc, other sizes (review 2026-12-13: the ticket and the numbers must agree)', () => {
  const at = (size: number, change: Partial<Selection> = {}) =>
    calc(BANANA_SHAKE, { ...changeSize(BANANA_SHAKE, defaultSelection(BANANA_SHAKE), size), ...change });

  it('Small: milk x 0.8, still 2 bananas, Regular = 1½ tsp', () => {
    // 148 x 0.8 + 2 x 105 + 6 g x 4 = 352 kcal; 12 x 0.8 + 28 + 6 = 44 g sugar
    expect(at(0)).toEqual({ price: 300, kcal: 352, totalSugar: 44, addedSugar: 6, protein: 8 });
  });

  it('Large: milk x 450/350, 3 bananas, Regular = 2½ tsp', () => {
    // 148 x 1.29 + 3 x 105 + 10 g x 4 = 545 kcal; 12 x 1.29 + 42 + 10 = 67 g sugar
    expect(at(2)).toEqual({ price: 450, kcal: 545, totalSugar: 67, addedSugar: 10, protein: 13 });
  });

  it.each([0, 1, 2])('honey adds exactly 6 g added sugar in size %i (it does not scale)', (size) => {
    expect(at(size, { extras: ['honey'] }).addedSugar - at(size).addedSugar).toBe(6);
  });

  it.each([0, 1, 2])('a protein scoop adds exactly 15 g protein in size %i', (size) => {
    expect(at(size, { extras: ['prot'] }).protein - at(size).protein).toBe(15);
  });

  it('added sugar always equals the ticketed teaspoons x 4 g when there are no add-ons', () => {
    for (const j of JUICES)
      for (let size = 0; size < SIZES.length; size++)
        for (let sugar = 0; sugar < SUGAR_LEVELS.length; sugar++) {
          const sel = { ...changeSize(j, defaultSelection(j), size), sugar };
          expect(calc(j, sel).addedSugar).toBe(sugarTsp(sugar, size) * 4);
        }
  });

  it('never shows more added sugar than total sugar, prices are whole PKR, sugar stays within 4 tsp', () => {
    for (const j of JUICES)
      for (let size = 0; size < SIZES.length; size++) {
        const { min, max } = unitBounds(j, size);
        for (let sugar = 0; sugar < SUGAR_LEVELS.length; sugar++) {
          expect(sugarTsp(sugar, size)).toBeLessThanOrEqual(MAX_TSP);
          for (let units = min; units <= max; units++)
            for (const extras of [[], ['honey'], EXTRAS.map((e) => e.id)] as Selection['extras'][]) {
              const n = calc(j, { sugar, size, units, extras });
              expect(n.addedSugar).toBeLessThanOrEqual(n.totalSugar);
              expect(Number.isInteger(n.price)).toBe(true);
              expect(n.price).toBeGreaterThan(0);
            }
        }
      }
  });
});

describe('sugarTsp and formatTsp', () => {
  it.each([
    [0, [0, 0, 0]],
    [1, [1, 1, 1.5]],
    [2, [1.5, 2, 2.5]],
    [3, [2.5, 3, 4]],
  ])('level %i is %j teaspoons for Small, Medium, Large', (level, tsp) => {
    expect([0, 1, 2].map((size) => sugarTsp(level, size))).toEqual(tsp);
  });

  it.each([
    [0, '0 tsp'],
    [0.5, '½ tsp'],
    [1, '1 tsp'],
    [2.5, '2½ tsp'],
    [4, '4 tsp'],
  ])('%d -> %s', (tsp, text) => {
    expect(formatTsp(tsp)).toBe(text);
  });
});

describe('unitBounds and changeSize', () => {
  it('allows 1 up to the size default plus 3', () => {
    expect(unitBounds(BANANA_SHAKE, 1)).toEqual({ min: 1, max: 5 });
    expect(unitBounds(BANANA_SHAKE, 2)).toEqual({ min: 1, max: 6 });
    expect(unitBounds(ORANGE, 1)).toEqual({ min: 1, max: 6 });
  });

  it('keeps "one extra banana" when the size changes', () => {
    const medPlusOne = { ...defaultSelection(BANANA_SHAKE), units: 3 };
    expect(changeSize(BANANA_SHAKE, medPlusOne, 2).units).toBe(4);
    expect(changeSize(BANANA_SHAKE, medPlusOne, 0).units).toBe(3);
  });

  it('never goes below 1 unit', () => {
    const fewest = { ...defaultSelection(DATES), units: 1 }; // 3 fewer than Medium's 4
    expect(changeSize(DATES, fewest, 0).units).toBe(1);
  });
});

describe('ticketLine', () => {
  it('writes the default order in plain English', () => {
    expect(ticketLine(ORANGE, defaultSelection(ORANGE))).toBe('Fresh Orange Juice (Medium), No sugar, 3 oranges');
  });

  it('states the teaspoons of sugar for the size', () => {
    expect(ticketLine(BANANA_SHAKE, defaultSelection(BANANA_SHAKE))).toBe(
      'Banana Milk Shake (Medium), Regular sugar (2 tsp), 2 bananas',
    );
    const large = changeSize(BANANA_SHAKE, defaultSelection(BANANA_SHAKE), 2);
    expect(ticketLine(BANANA_SHAKE, large)).toBe('Banana Milk Shake (Large), Regular sugar (2½ tsp), 3 bananas');
  });

  it('does not write "No sugar" when honey is added (review finding 2026-12-13, D-033)', () => {
    const sel: Selection = { ...defaultSelection(BANANA_SHAKE), sugar: 0, extras: ['honey'] };
    expect(ticketLine(BANANA_SHAKE, sel)).toBe('Banana Milk Shake (Medium), No table sugar, 2 bananas, with honey (1 tsp)');
    expect(calc(BANANA_SHAKE, sel).addedSugar).toBe(6);
  });

  it('keeps "No sugar" when nothing sweet is added', () => {
    const sel: Selection = { ...defaultSelection(BANANA_SHAKE), sugar: 0, extras: ['chia'] };
    expect(ticketLine(BANANA_SHAKE, sel)).toBe('Banana Milk Shake (Medium), No sugar, 2 bananas, with chia seeds');
  });

  it('names the sugar level and add-ons', () => {
    const sel: Selection = { sugar: 1, size: 2, units: 3, extras: ['chia', 'honey'] };
    expect(ticketLine(BANANA_SHAKE, sel)).toBe(
      'Banana Milk Shake (Large), Less sugar (1½ tsp), 3 bananas, with chia seeds and honey (1 tsp)',
    );
  });
});
