import { createContext, useContext, useState, type ReactNode } from 'react';

import type { LocationKey } from '@/data/tandrust';

type AppState = {
  location: LocationKey;
  setLocation: (k: LocationKey) => void;
  locationSheetOpen: boolean;
  setLocationSheetOpen: (open: boolean) => void;
  cartCount: number;
};

const Ctx = createContext<AppState | null>(null);

// Shared app state. Only the delivery location is needed by the Home screen so far;
// the cart stays empty until the juice detail and cart screens are converted.
export function AppStateProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<LocationKey>('gulberg');
  const [locationSheetOpen, setLocationSheetOpen] = useState(false);
  return (
    <Ctx.Provider
      value={{ location, setLocation, locationSheetOpen, setLocationSheetOpen, cartCount: 0 }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAppState() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAppState must be used inside AppStateProvider');
  return v;
}
