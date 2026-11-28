// compare.js — same product, several stores: the cross-store showdowns.
// Each showdown lists every store price found this morning (28 Nov 2026).
// best is the store with the lowest price; gap is what the best price saves
// against the highest price in the showdown. The ledger row of the best
// price links here, so a shopper can see the comparison before they buy.
export const SHOWDOWNS = [
  { id: 'sony-xm5', name: 'Sony WH-1000XM5', prices: [['Amazon', 169.99], ['Best Buy', 179.99], ['Target', 189.99]] },
  { id: 'airpods-pro-3', name: 'Apple AirPods Pro 3', prices: [['Amazon', 199.00], ['Walmart', 209.00], ['Target', 219.00]] },
  { id: 'dyson-v9', name: 'Dyson V9 Detect Absolute', prices: [['Amazon', 269.99], ['Walmart', 279.99], ['Best Buy', 299.99]] },
  { id: 'macbook-air-13-m4', name: 'Apple MacBook Air 13" M4', prices: [['Amazon', 749.00], ['Costco', 779.00], ['Best Buy', 799.00]] },
  { id: 'lg-65-c6', name: 'LG 65" C6 OLED evo', prices: [['Amazon', 1399.99], ['Best Buy', 1449.99]] },
  { id: 'samsung-9100-pro', name: 'Samsung 9100 Pro 4TB SSD', prices: [['Amazon', 349.99], ['Newegg', 369.99], ['Best Buy', 379.99]] },
  { id: 'ipad-11-a16', name: 'Apple iPad 11" A16', prices: [['Amazon', 269.00], ['Walmart', 279.00], ['Target', 289.00]] },
  { id: 'quest-3s', name: 'Meta Quest 3S 256GB', prices: [['Amazon', 249.99], ['Walmart', 259.99], ['Best Buy', 269.99]] },
  { id: 'ninja-creami', name: 'Ninja Creami (NC301)', prices: [['Walmart', 149.99], ['Amazon', 159.99], ['Target', 169.99]] },
  { id: 'beats-studio-pro', name: 'Beats Studio Pro', prices: [['Walmart', 99.00], ['Amazon', 109.99], ['Target', 119.99]] },
  { id: 'kitchenaid-mixer', name: 'KitchenAid Artisan Series 5', prices: [['Target', 249.99], ['Amazon', 279.99], ['Best Buy', 299.99]] },
  { id: 'galaxy-watch-8', name: 'Samsung Galaxy Watch 8 (44mm)', prices: [['Target', 249.99], ['Amazon', 259.99], ['Best Buy', 269.99]] },
];

// Best (lowest) price in a showdown, with its store.
export function bestOf(show) {
  let best = show.prices[0];
  for (const p of show.prices) if (p[1] < best[1]) best = p;
  return best;
}

// What the best price saves against the highest price in the showdown.
export function showdownGap(show) {
  let hi = show.prices[0][1];
  for (const p of show.prices) if (p[1] > hi) hi = p[1];
  return hi - bestOf(show)[1];
}

export function findShowdown(id) {
  return SHOWDOWNS.find((s) => s.id === id) || null;
}
