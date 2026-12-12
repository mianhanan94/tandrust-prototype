import { byoErrors, byoLine, byoTicketLine, byoTotals, defaultByo } from '../byo';

describe('build your own', () => {
  it('starts with orange juice and banana', () => {
    const b = defaultByo();
    expect(byoTotals(b)).toEqual({ price: 190, kcal: 145 });
    expect(byoLine(b)).toBe('Orange juice with banana');
    expect(byoErrors(b)).toEqual([]);
  });

  it('adds fruits and a booster to price, kcal and the ticket line', () => {
    const b = { base: 3, fruits: [1, 4], boost: 2 }; // milk, mango, dates, protein scoop
    expect(byoTotals(b)).toEqual({ price: 150 + 60 + 50 + 120, kcal: 120 + 80 + 60 + 100 });
    expect(byoTicketLine(b)).toBe('Custom juice: Milk with mango, dates and protein scoop');
  });

  it.each([
    ['no fruit', [], ['Pick at least 1 fruit.']],
    ['four fruits', [0, 1, 2, 3], ['Pick up to 3 fruits.']],
    ['three fruits', [0, 1, 2], []],
  ])('validates %s', (_name, fruits, errors) => {
    expect(byoErrors({ base: 0, fruits, boost: 0 })).toEqual(errors);
  });
});
