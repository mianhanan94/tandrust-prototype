import type { CartItem, CustomCartItem, MenuCartItem } from '@/state/app-state';

import { reorderLines } from '../orders';

const orange: MenuCartItem = {
  kind: 'menu',
  juiceId: 2,
  storeId: 'm1',
  qty: 2,
  price: 220,
  line: 'Fresh Orange Juice (Medium), No sugar, 3 oranges',
  selection: { sugar: 0, size: 1, units: 3, extras: [] },
};

describe('reorderLines (brief 006)', () => {
  it('copies lines and quantities when nothing changed', () => {
    const r = reorderLines([orange]);
    expect(r).toEqual({ lines: [orange], missing: [], priceChanged: false });
  });

  it('uses today’s price and says so', () => {
    const r = reorderLines([{ ...orange, price: 199 }]);
    expect(r.lines[0].price).toBe(220);
    expect(r.priceChanged).toBe(true);
  });

  it('drops juices that are no longer on the menu and names them', () => {
    const gone: CartItem = { ...orange, juiceId: 999, line: 'Old Juice (Medium)' };
    const r = reorderLines([orange, gone]);
    expect(r.lines).toHaveLength(1);
    expect(r.missing).toEqual(['Old Juice (Medium)']);
  });

  it('keeps build-your-own blends', () => {
    const blend: CustomCartItem = {
      kind: 'custom',
      storeId: 'g1',
      qty: 1,
      price: 190,
      line: 'Custom juice: Orange juice with banana',
      byo: { base: 0, fruits: [0], boost: 0 },
    };
    expect(reorderLines([blend])).toEqual({ lines: [blend], missing: [], priceChanged: false });
  });
});
