// Data hook for the juice detail screen. Reads local sample data for now;
// only this file changes when Supabase is added (brief 002).

import { type Query, useSampleQuery } from './stores';
import { JUICES, STORES, type Juice, type Store } from './tandrust';

export type JuiceDetail = { juice: Juice; store: Store };

/** A juice and its store, or null when the id is unknown. */
export function getJuice(id: string): JuiceDetail | null {
  const juice = JUICES.find((j) => String(j.id) === id);
  if (!juice) return null;
  const store = STORES.find((s) => s.id === juice.store);
  return store ? { juice, store } : null;
}

export function useJuice(id: string): Query<JuiceDetail | null> {
  return useSampleQuery(() => getJuice(id));
}
