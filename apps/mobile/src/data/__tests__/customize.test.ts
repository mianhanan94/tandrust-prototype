import { EXTRAS, SIZES, SUGAR_LEVELS, calc, defaultSelection, ticketLine, unitBounds, type Selection } from '../customize';
import { JUICES, type Juice } from '../tandrust';

const juice = (id: number): Juice => JUICES.find((j) => j.id === id)!;
const BANANA_SHAKE = juice(1); // Rs 350, 390 kcal, 40 g natural sugar, 10 g protein, 2 bananas, Regular sugar
const ORANGE = juice(2); // Rs 220, 112 kcal, 21 g natural sugar, 3 oranges, no added sugar

describe('calc', () => {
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
    ['extra sugar adds 4 g per level', { sugar: 3 }, { addedSugar: 12, totalSugar: 52 }],
    ['small is Rs 50 less and 0.8x nutrition', { size: 0 }, { price: 300, kcal: 312, protein: 8 }],
    ['large is Rs 100 more and 1.3x nutrition', { size: 2 }, { price: 450, kcal: 507, protein: 13 }],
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

  it('never shows more added sugar than total sugar, and prices are whole PKR', () => {
    for (const j of JUICES) {
      const { min, max } = unitBounds(j);
      for (let sugar = 0; sugar < SUGAR_LEVELS.length; sugar++)
        for (let size = 0; size < SIZES.length; size++)
          for (let units = min; units <= max; units++)
            for (const extras of [[], ['honey'], EXTRAS.map((e) => e.id)] as Selection['extras'][]) {
              const n = calc(j, { sugar, size, units, extras });
              expect(n.addedSugar).toBeLessThanOrEqual(n.totalSugar);
              expect(Number.isInteger(n.price)).toBe(true);
              expect(n.price).toBeGreaterThan(0);
            }
    }
  });
});

describe('unitBounds', () => {
  it('allows 1 up to the default plus 3', () => {
    expect(unitBounds(BANANA_SHAKE)).toEqual({ min: 1, max: 5 });
    expect(unitBounds(ORANGE)).toEqual({ min: 1, max: 6 });
  });
});

describe('ticketLine', () => {
  it('writes the default order in plain English', () => {
    expect(ticketLine(ORANGE, defaultSelection(ORANGE))).toBe('Fresh Orange Juice (Medium), No sugar, 3 oranges');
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
      'Banana Milk Shake (Large), Less sugar, 3 bananas, with chia seeds and honey (1 tsp)',
    );
  });
});
