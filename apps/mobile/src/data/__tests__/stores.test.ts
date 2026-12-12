import { getHomeJuices, getJuice, goalBadge } from '../juices';
import { deliversTo, getNearbyStores, getStoreMenu } from '../stores';
import { matchesGoal, JUICES } from '../tandrust';

const ids = (xs: { id: string }[]) => xs.map((x) => x.id);

describe('getNearbyStores (delivery radius, D-027)', () => {
  it.each([
    ['gulberg', ['g1', 's4', 'm1', 'f1']], // all inside their radius, nearest first
    ['dha', ['s4', 'm1']], // g1 6.5 km > 5, f1 5.2 km > 4.5
    ['johar', ['f1', 's4']],
    ['out', []], // Raiwind Road: nothing delivers
  ] as const)('%s', (loc, expected) => {
    expect(ids(getNearbyStores(loc))).toEqual(expected);
  });

  it('includes the distance to each store', () => {
    expect(getNearbyStores('gulberg')[0]).toMatchObject({ id: 'g1', distanceKm: 1.2 });
  });

  it('finds stores by store name or by a juice they sell', () => {
    expect(ids(getNearbyStores('gulberg', 'mango cart'))).toEqual(['m1']);
    expect(ids(getNearbyStores('gulberg', 'orange'))).toEqual(['m1', 'f1']);
    expect(getNearbyStores('gulberg', 'pizza')).toEqual([]);
  });
});

describe('deliversTo (used by reorder, cart and checkout)', () => {
  it.each([
    ['g1', 'gulberg', true], // 1.2 km, radius 5
    ['g1', 'dha', false], // 6.5 km
    ['f1', 'dha', false], // 5.2 km, radius 4.5
    ['s4', 'dha', true],
    ['g1', 'out', false], // Raiwind Road
  ] as const)('%s to %s is %s', (store, loc, expected) => {
    expect(deliversTo(store, loc)).toBe(expected);
  });
});

describe('getHomeJuices', () => {
  const names = (...a: Parameters<typeof getHomeJuices>) => getHomeJuices(...a).map((j) => j.name);

  it('finds juices by store name (review finding 2026-12-13)', () => {
    expect(names('gulberg', '', 'Green Glass')).toEqual(['Banana Milk Shake', 'Green Detox', 'Date and Almond Shake']);
  });

  it('still finds juices by juice name', () => {
    expect(names('gulberg', '', 'orange')).toEqual(['Fresh Orange Juice', 'Carrot Orange Blend']);
  });

  it('never shows juices from stores that do not deliver to the location', () => {
    expect(names('out', '', '')).toEqual([]);
    expect(names('dha', '', 'Green Glass')).toEqual([]);
  });

  it('combines the goal chip with the search', () => {
    expect(names('gulberg', 'cal', 'green glass')).toEqual(['Green Detox']);
  });
});

describe('goalBadge', () => {
  const banana = JUICES[0];
  it.each([
    ['', '390 kcal'],
    ['cal', '390 kcal'],
    ['sugar', '48 g sugar'],
    ['protein', '10 g protein'],
  ] as const)('goal "%s" shows %s', (goal, text) => {
    expect(goalBadge(banana, goal)).toBe(text);
  });
});

describe('getStoreMenu', () => {
  it('returns the store and only its juices', () => {
    const menu = getStoreMenu('g1', 'gulberg')!;
    expect(menu.store.name).toBe('Green Glass Juices');
    expect(menu.juices.map((j) => j.id)).toEqual([1, 3, 7]);
  });

  it('returns null for an unknown store', () => {
    expect(getStoreMenu('nope')).toBeNull();
  });
});

describe('getJuice', () => {
  it('returns the juice with its store', () => {
    expect(getJuice('2')).toMatchObject({ juice: { name: 'Fresh Orange Juice' }, store: { id: 'm1' } });
  });

  it('returns null for an unknown id', () => {
    expect(getJuice('999')).toBeNull();
  });
});

describe('matchesGoal (default recipe, medium)', () => {
  const names = (goal: Parameters<typeof matchesGoal>[1]) =>
    JUICES.filter((j) => matchesGoal(j, goal)).map((j) => j.name);

  it('Low sugar keeps juices with 20 g total sugar or less', () => {
    expect(names('sugar')).toEqual(['Green Detox', 'Watermelon Cooler', 'Carrot Orange Blend']);
  });

  it('High protein keeps 9 g or more', () => {
    expect(names('protein')).toEqual(['Banana Milk Shake', 'Mango Shake', 'Date and Almond Shake']);
  });

  it('Low calories keeps 120 kcal or less', () => {
    expect(names('cal')).toEqual(['Fresh Orange Juice', 'Green Detox', 'Watermelon Cooler', 'Carrot Orange Blend']);
  });
});
