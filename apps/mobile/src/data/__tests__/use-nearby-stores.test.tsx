import { renderHook } from '@testing-library/react-native';

import { useNearbyStores, useStoreMenu } from '../stores';

describe('data hooks', () => {
  it('useNearbyStores returns the stores that deliver to the location', async () => {
    const { result } = await renderHook(() => useNearbyStores('dha'));
    expect(result.current.status).toBe('success');
    if (result.current.status === 'success') expect(result.current.data.map((s) => s.id)).toEqual(['s4', 'm1']);
  });

  it('useNearbyStores returns an empty list where nothing delivers', async () => {
    const { result } = await renderHook(() => useNearbyStores('out'));
    expect(result.current).toMatchObject({ status: 'success', data: [] });
  });

  it('useStoreMenu returns null data for an unknown store', async () => {
    const { result } = await renderHook(() => useStoreMenu('nope'));
    expect(result.current).toMatchObject({ status: 'success', data: null });
  });
});
