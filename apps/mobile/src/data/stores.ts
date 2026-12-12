// Data hooks for the store list and store menu screens.
// For now they read the local sample data (src/data/tandrust.ts). When Supabase
// is added (brief 002) only these hooks change; the screens stay the same.

import { useCallback, useState } from 'react';

import { JUICES, LOCATIONS, STORES, type Juice, type LocationKey, type Store, type StoreId } from './tandrust';

export type Query<T> =
  | { status: 'loading'; retry: () => void }
  | { status: 'error'; message: string; retry: () => void }
  | { status: 'success'; data: T; retry: () => void };

export type NearbyStore = Store & { distanceKm: number };

export type StoreMenu = { store: NearbyStore | Store; juices: Juice[] };

/** Stores whose delivery radius covers the location, nearest first, filtered by name or juice name. */
export function getNearbyStores(location: LocationKey, query = ''): NearbyStore[] {
  const q = query.trim().toLowerCase();
  return STORES.map((s) => ({ ...s, distanceKm: LOCATIONS[location].distance[s.id] }))
    .filter((s) => s.distanceKm <= s.radius)
    .filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        JUICES.some((j) => j.store === s.id && j.name.toLowerCase().includes(q)),
    )
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

/** True when the store's delivery radius covers the location (D-027). */
export function deliversTo(storeId: StoreId, location: LocationKey): boolean {
  const store = STORES.find((s) => s.id === storeId);
  return !!store && LOCATIONS[location].distance[storeId] <= store.radius;
}

const isStoreId = (id: string): id is StoreId => STORES.some((s) => s.id === id);

/** A store and its menu, or null when the id is unknown. */
export function getStoreMenu(id: string, location?: LocationKey): StoreMenu | null {
  if (!isStoreId(id)) return null;
  const store = STORES.find((s) => s.id === id)!;
  return {
    store: location ? { ...store, distanceKm: LOCATIONS[location].distance[id] } : store,
    juices: JUICES.filter((j) => j.store === id),
  };
}

// Sample data is synchronous, so these are always "success" today. The retry
// counter is kept so the error UI already has something real to call.
export function useSampleQuery<T>(read: () => T): Query<T> {
  const [, setAttempt] = useState(0);
  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  try {
    return { status: 'success', data: read(), retry };
  } catch (e) {
    return { status: 'error', message: e instanceof Error ? e.message : 'Something went wrong', retry };
  }
}

export function useNearbyStores(location: LocationKey, query = ''): Query<NearbyStore[]> {
  return useSampleQuery(() => getNearbyStores(location, query));
}

export function useStoreMenu(id: string, location?: LocationKey): Query<StoreMenu | null> {
  return useSampleQuery(() => getStoreMenu(id, location));
}
