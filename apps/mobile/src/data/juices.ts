// Data hook for the juice detail screen. Reads local sample data for now;
// only this file changes when Supabase is added (brief 002).

import { type Query, useSampleQuery } from './stores';
import { getNearbyStores } from './stores';
import { JUICES, STORES, matchesGoal, type Goal, type Juice, type LocationKey, type Store } from './tandrust';

export type JuiceDetail = { juice: Juice; store: Store };

/** A juice and its store, or null when the id is unknown. */
export function getJuice(id: string): JuiceDetail | null {
  const juice = JUICES.find((j) => String(j.id) === id);
  if (!juice) return null;
  const store = STORES.find((s) => s.id === juice.store);
  return store ? { juice, store } : null;
}

/**
 * Juices for the Home grid: only from stores that deliver to the location,
 * matching the goal chip, and matching the search by juice name or store name.
 */
export function getHomeJuices(location: LocationKey, goal: Goal, query: string): Juice[] {
  const near = new Map(getNearbyStores(location).map((s) => [s.id, s.name.toLowerCase()]));
  const q = query.trim().toLowerCase();
  return JUICES.filter((j) => {
    const storeName = near.get(j.store);
    if (storeName === undefined || !matchesGoal(j, goal)) return false;
    return !q || j.name.toLowerCase().includes(q) || storeName.includes(q);
  });
}

export function useJuice(id: string): Query<JuiceDetail | null> {
  return useSampleQuery(() => getJuice(id));
}
