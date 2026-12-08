// Sample data copied from the HTML prototype. Placeholders, not final content.

export type LocationKey = 'gulberg' | 'dha' | 'johar' | 'out';
export type StoreId = 'g1' | 'm1' | 'f1' | 's4';
export type Goal = '' | 'sugar' | 'protein' | 'cal';

export type Location = { name: string; distance: Record<StoreId, number> };

export type Store = {
  id: StoreId;
  name: string;
  rating: number;
  time: string;
  fee: number;
  min: number;
  radius: number;
  color: string;
  status: 'open' | 'busy' | 'closed';
};

export type Juice = {
  id: number;
  name: string;
  store: StoreId;
  price: number;
  color: string;
  kcal: number;
  /** natural sugar, g */
  naturalSugar: number;
  protein: number;
  /** default added-sugar level (index into sugar options) */
  defaultSugar: number;
};

export const LOCATIONS: Record<LocationKey, Location> = {
  gulberg: { name: 'Gulberg III, Lahore', distance: { g1: 1.2, m1: 2.8, f1: 4.1, s4: 2.0 } },
  dha: { name: 'DHA Phase 5, Lahore', distance: { g1: 6.5, m1: 4.4, f1: 5.2, s4: 3.0 } },
  johar: { name: 'Johar Town, Lahore', distance: { g1: 7.0, m1: 6.0, f1: 3.5, s4: 4.0 } },
  out: { name: 'Raiwind Road (outside radius)', distance: { g1: 14, m1: 15, f1: 16, s4: 15 } },
};

export const STORES: Store[] = [
  { id: 'g1', name: 'Green Glass Juices', rating: 4.6, time: '25-35 min', fee: 99, min: 400, radius: 5, color: '#087A5A', status: 'open' },
  { id: 'm1', name: 'Mango Cart', rating: 4.4, time: '20-30 min', fee: 79, min: 300, radius: 5, color: '#F9A825', status: 'open' },
  { id: 'f1', name: 'Fresh Press', rating: 4.7, time: '35-45 min', fee: 129, min: 500, radius: 4.5, color: '#D6335A', status: 'busy' },
  { id: 's4', name: 'Sip and Squeeze', rating: 4.2, time: '25-35 min', fee: 89, min: 350, radius: 5, color: '#7B61FF', status: 'closed' },
];

export const JUICES: Juice[] = [
  { id: 1, name: 'Banana Milk Shake', store: 'g1', price: 350, color: '#F5D76E', kcal: 390, naturalSugar: 40, protein: 10, defaultSugar: 2 },
  { id: 2, name: 'Fresh Orange Juice', store: 'm1', price: 220, color: '#FF9F1C', kcal: 112, naturalSugar: 21, protein: 2, defaultSugar: 0 },
  { id: 3, name: 'Green Detox', store: 'g1', price: 320, color: '#7BC67B', kcal: 95, naturalSugar: 14, protein: 2, defaultSugar: 0 },
  { id: 4, name: 'Mango Shake', store: 'm1', price: 330, color: '#FFB627', kcal: 300, naturalSugar: 39, protein: 9, defaultSugar: 2 },
  { id: 5, name: 'Watermelon Cooler', store: 'f1', price: 240, color: '#FF6B81', kcal: 92, naturalSugar: 18, protein: 2, defaultSugar: 0 },
  { id: 6, name: 'Carrot Orange Blend', store: 'f1', price: 260, color: '#FF8C42', kcal: 105, naturalSugar: 16, protein: 2, defaultSugar: 0 },
  { id: 7, name: 'Date and Almond Shake', store: 'g1', price: 420, color: '#A47551', kcal: 370, naturalSugar: 31, protein: 12, defaultSugar: 1 },
  { id: 8, name: 'Pomegranate Fresh', store: 'f1', price: 380, color: '#C2185B', kcal: 134, naturalSugar: 31, protein: 0, defaultSugar: 0 },
  { id: 9, name: 'Sugarcane Juice', store: 's4', price: 150, color: '#C6D870', kcal: 180, naturalSugar: 45, protein: 0, defaultSugar: 0 },
];

export const GOALS: { key: Goal; label: string }[] = [
  { key: '', label: 'All' },
  { key: 'sugar', label: 'Low sugar' },
  { key: 'protein', label: 'High protein' },
  { key: 'cal', label: 'Low calories' },
];

export const rs = (n: number) => 'Rs. ' + Math.round(n).toLocaleString('en-US');

export const storeById = (id: StoreId) => STORES.find((s) => s.id === id)!;

export const storesNear = (loc: LocationKey) =>
  STORES.filter((s) => LOCATIONS[loc].distance[s.id] <= s.radius);

// Same rules as the prototype's goals(): default recipe, medium size.
// Added sugar is 4 g per sugar level.
export function matchesGoal(j: Juice, goal: Goal) {
  const totalSugar = j.naturalSugar + j.defaultSugar * 4;
  if (goal === 'sugar') return totalSugar <= 20;
  if (goal === 'protein') return j.protein >= 9;
  if (goal === 'cal') return j.kcal <= 120;
  return true;
}
