import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import type { ByoSelection } from '@/data/byo';
import type { Selection } from '@/data/customize';
import { DELIVERED, DEMO_AUTO_LAST_STAGE, DEMO_STEP_MS } from '@/data/orders';
import type { LocationKey, StoreId } from '@/data/tandrust';

type CartLineBase = {
  storeId: StoreId;
  qty: number;
  /** unit price in whole PKR (preview only; the server will price the real order) */
  price: number;
  /** plain-English line for the store */
  line: string;
};

/** A juice from a store's menu, with the customer's choices. */
export type MenuCartItem = CartLineBase & { kind: 'menu'; juiceId: number; selection: Selection };

/** A "Build your own" blend (no menu juice behind it). */
export type CustomCartItem = CartLineBase & { kind: 'custom'; byo: ByoSelection };

export type CartItem = MenuCartItem | CustomCartItem;

export type User = { name: string; email: string };

/** What the store does if an item is unavailable (D-025). */
export type UnavailablePolicy = 'substitute' | 'remove' | 'cancel';

export type Order = {
  id: string;
  storeId: StoreId;
  /** "1 x Banana Milk Shake (Medium), ..." */
  lines: string[];
  /** cart lines at order time, used for Reorder */
  items: CartItem[];
  /** subtotal + delivery fee, whole PKR, paid in cash on delivery */
  total: number;
  when: string;
  /** index into STAGES (src/data/orders.ts); 0 = placed */
  stage: number;
  cancelled: boolean;
  /** 1 to 5 stars, after delivery */
  rating: number | null;
  unavailablePolicy: UnavailablePolicy;
  address: string;
  phone: string;
  note: string;
};

export type OrderDetails = Pick<Order, 'unavailablePolicy' | 'address' | 'phone' | 'note'>;

type AppState = {
  location: LocationKey;
  setLocation: (k: LocationKey) => void;
  /** False until the customer allows location or picks an address on first launch. */
  locationChosen: boolean;
  setLocationChosen: (v: boolean) => void;
  locationSheetOpen: boolean;
  setLocationSheetOpen: (open: boolean) => void;
  cart: CartItem[];
  cartCount: number;
  /** sum of line prices x quantities, whole PKR */
  cartSubtotal: number;
  cartStoreId: StoreId | null;
  /** Adds the item. Returns false (and adds nothing) if the cart holds another store's items. */
  addToCart: (item: CartItem) => boolean;
  /** Clears the cart and adds the item (one store per cart, D-007). */
  replaceCart: (item: CartItem) => void;
  /** Changes a line's quantity by delta; a line that drops below 1 is removed. */
  changeQty: (index: number, delta: number) => void;
  removeLine: (index: number) => void;
  /** Replaces one line, keeping its quantity (Edit choices in the cart). */
  updateLine: (index: number, item: CartItem) => void;
  /** Signed-in customer, or null for a guest (login is asked only at checkout, D-034). */
  user: User | null;
  logIn: (user: User) => void;
  logOut: () => void;
  orders: Order[];
  /** Turns the cart into an order (sample only: nothing is sent to a server), clears the cart and returns the order. */
  placeOrder: (details: OrderDetails, deliveryFee: number) => Order | null;
  /** Demo only: in the real app the store moves the order from the admin panel. */
  advanceOrder: (id: string) => void;
  /** Allowed only while the store has not accepted the order. */
  cancelOrder: (id: string) => void;
  rateOrder: (id: string, stars: number) => void;
  /** Replaces the cart with these lines (Reorder). */
  setCartLines: (items: CartItem[]) => void;
  /** Short message shown at the top of the screen for a moment (prototype toast). */
  toast: string;
  showToast: (message: string) => void;
};

const TOAST_MS = 1800;

// Sample past order, as in the prototype.
const SAMPLE_ORDERS: Order[] = [
  {
    id: 'T-1042',
    storeId: 'm1',
    lines: ['1 x Fresh Orange Juice (Medium), No sugar, 3 oranges'],
    items: [
      {
        kind: 'menu',
        juiceId: 2,
        storeId: 'm1',
        qty: 1,
        price: 220,
        line: 'Fresh Orange Juice (Medium), No sugar, 3 oranges',
        selection: { sugar: 0, size: 1, units: 3, extras: [] },
      },
    ],
    total: 299,
    when: 'Last Friday',
    stage: 4,
    cancelled: false,
    rating: null,
    unavailablePolicy: 'substitute',
    address: 'House 12, Street 4, Gulberg III, Lahore',
    phone: '0300 1234567',
    note: '',
  },
];

const Ctx = createContext<AppState | null>(null);

// Shared app state on the device. Guests can fill the cart (D-034); it never goes to the server.
export function AppStateProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<LocationKey>('gulberg');
  const [locationSheetOpen, setLocationSheetOpen] = useState(false);
  const [locationChosen, setLocationChosen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>(SAMPLE_ORDERS);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), TOAST_MS);
    return () => clearTimeout(t);
  }, [toast]);
  // Orders placed in this session move on by themselves, standing in for Supabase Realtime.
  const live = useRef(new Set<string>());

  useEffect(() => {
    const due = orders.some((o) => live.current.has(o.id) && !o.cancelled && o.stage < DEMO_AUTO_LAST_STAGE);
    if (!due) return;
    const t = setTimeout(
      () =>
        setOrders((os) =>
          os.map((o) =>
            live.current.has(o.id) && !o.cancelled && o.stage < DEMO_AUTO_LAST_STAGE ? { ...o, stage: o.stage + 1 } : o,
          ),
        ),
      DEMO_STEP_MS,
    );
    return () => clearTimeout(t);
  }, [orders]);

  const updateOrder = (id: string, f: (o: Order) => Order) =>
    setOrders((os) => os.map((o) => (o.id === id ? f(o) : o)));

  const value = useMemo<AppState>(() => {
    const cartStoreId = cart.length ? cart[0].storeId : null;
    return {
      location,
      setLocation,
      locationChosen,
      setLocationChosen,
      locationSheetOpen,
      setLocationSheetOpen,
      cart,
      cartCount: cart.reduce((n, i) => n + i.qty, 0),
      cartSubtotal: cart.reduce((n, i) => n + i.price * i.qty, 0),
      cartStoreId,
      addToCart: (item) => {
        if (cartStoreId && cartStoreId !== item.storeId) return false;
        setCart((c) => [...c, item]);
        return true;
      },
      replaceCart: (item) => setCart([item]),
      changeQty: (index, delta) =>
        setCart((c) =>
          c.flatMap((it, i) => (i !== index ? [it] : it.qty + delta < 1 ? [] : [{ ...it, qty: it.qty + delta }])),
        ),
      removeLine: (index) => setCart((c) => c.filter((_, i) => i !== index)),
      updateLine: (index, item) => setCart((c) => c.map((it, i) => (i === index ? { ...item, qty: it.qty } : it))),
      user,
      logIn: setUser,
      logOut: () => setUser(null),
      orders,
      placeOrder: (details, deliveryFee) => {
        if (!cartStoreId || !user) return null;
        const subtotal = cart.reduce((n, i) => n + i.price * i.qty, 0);
        const order: Order = {
          id: `T-${1042 + orders.length}`,
          storeId: cartStoreId,
          lines: cart.map((i) => `${i.qty} x ${i.line}`),
          items: cart,
          total: subtotal + deliveryFee,
          when: 'Just now',
          stage: 0,
          cancelled: false,
          rating: null,
          ...details,
        };
        live.current.add(order.id);
        setOrders((o) => [order, ...o]);
        setCart([]);
        return order;
      },
      advanceOrder: (id) =>
        updateOrder(id, (o) => (o.cancelled ? o : { ...o, stage: Math.min(DELIVERED, o.stage + 1) })),
      cancelOrder: (id) => updateOrder(id, (o) => (o.stage === 0 ? { ...o, cancelled: true } : o)),
      setCartLines: (items) => setCart(items),
      toast,
      showToast: setToast,
      rateOrder: (id, stars) => updateOrder(id, (o) => (o.stage === DELIVERED ? { ...o, rating: stars } : o)),
    };
  }, [location, locationChosen, locationSheetOpen, cart, user, orders, toast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppState() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAppState must be used inside AppStateProvider');
  return v;
}
