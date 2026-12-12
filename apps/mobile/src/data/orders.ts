import { byoTicketLine, byoTotals } from './byo';
import { calc, ticketLine } from './customize';
import { JUICES } from './tandrust';
import type { CartItem } from '@/state/app-state';

// Order status stages shown on the tracking screen (brain/facts.md: placed,
// accepted, preparing, out_for_delivery, delivered; cancelled is separate).
export const STAGES = [
  'Order placed',
  'Accepted by store',
  'Preparing your juice',
  'Out for delivery',
  'Delivered',
] as const;

export const DELIVERED = STAGES.length - 1;

/** Sample only: a newly placed order moves one stage every few seconds, up to "Out for delivery". */
export const DEMO_STEP_MS = 6000;
export const DEMO_AUTO_LAST_STAGE = 3;

/**
 * Rebuilds an order's lines for Reorder at today's prices. Juices that are no
 * longer on the menu are dropped and named in `missing`, so the app can say what changed.
 */
export function reorderLines(items: CartItem[]): { lines: CartItem[]; missing: string[]; priceChanged: boolean } {
  const lines: CartItem[] = [];
  const missing: string[] = [];
  let priceChanged = false;
  for (const it of items) {
    if (it.kind === 'custom') {
      const price = byoTotals(it.byo).price;
      if (price !== it.price) priceChanged = true;
      lines.push({ ...it, price, line: byoTicketLine(it.byo) });
      continue;
    }
    const j = JUICES.find((x) => x.id === it.juiceId);
    if (!j) {
      missing.push(it.line);
      continue;
    }
    const price = calc(j, it.selection).price;
    if (price !== it.price) priceChanged = true;
    lines.push({ ...it, storeId: j.store, price, line: ticketLine(j, it.selection) });
  }
  return { lines, missing, priceChanged };
}
