import { act, renderHook } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { calc, changeSize, defaultSelection, ticketLine } from '@/data/customize';
import { JUICES } from '@/data/tandrust';

import { AppStateProvider, useAppState, type MenuCartItem } from '../app-state';

const wrapper = ({ children }: { children: ReactNode }) => <AppStateProvider>{children}</AppStateProvider>;
const banana = JUICES[0];
const line = (selection = defaultSelection(banana)): MenuCartItem => ({
  kind: 'menu',
  juiceId: banana.id,
  storeId: banana.store,
  qty: 1,
  price: calc(banana, selection).price,
  line: ticketLine(banana, selection),
  selection,
});

describe('cart: Edit choices (review 2026-12-13)', () => {
  it('replaces the recipe and price but keeps the quantity', async () => {
    const { result } = await renderHook(() => useAppState(), { wrapper });
    await act(async () => {
      result.current.addToCart(line());
    });
    await act(async () => {
      result.current.changeQty(0, 1);
    });
    expect(result.current.cart[0].qty).toBe(2);

    const large = changeSize(banana, defaultSelection(banana), 2);
    await act(async () => {
      result.current.updateLine(0, line(large));
    });
    expect(result.current.cart[0]).toMatchObject({
      qty: 2,
      price: 450,
      line: 'Banana Milk Shake (Large), Regular sugar (2½ tsp), 3 bananas',
    });
    expect(result.current.cartSubtotal).toBe(900);
  });

  it('refuses an item from another store (one store per cart)', async () => {
    const { result } = await renderHook(() => useAppState(), { wrapper });
    await act(async () => {
      result.current.addToCart(line());
    });
    let added = true;
    await act(async () => {
      added = result.current.addToCart({ ...line(), juiceId: 2, storeId: 'm1' });
    });
    expect(added).toBe(false);
    expect(result.current.cart).toHaveLength(1);
  });
});
