// score.js — one number per deal, and the money maths, so every figure the
// ledger shows adds up. The score blends how deep the cut is, how much cash
// it saves, whether it is a new low, and whether it is the best price across
// stores. Verdicts come from the data (deals.js); the score only ranks.
import { findShowdown, showdownGap } from './compare.js';

export function pctOff(deal) {
  if (deal.was <= 0) return 0;
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export function saved(deal) {
  return Math.max(0, deal.was - deal.sale);
}

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

export function money2(n) {
  return '$' + n.toFixed(2);
}

// 0–100. Deep cuts count most; a new low and a cross-store best add a
// bonus; a WAIT or FAKE SALE is capped low whatever the numbers say.
export function scoreDeal(deal) {
  if (deal.verdict === 'FAKE SALE') return 8;
  if (deal.verdict === 'WAIT') return 22;
  let s = pctOff(deal) * 0.9 + Math.min(25, saved(deal) / 40);
  if (deal.verdict === 'NEW LOW') s += 14;
  else if (deal.verdict === 'STRONG') s += 6;
  if (deal.show) {
    const show = findShowdown(deal.show);
    if (show && showdownGap(show) >= 20) s += 4;
  }
  return Math.max(1, Math.min(99, Math.round(s)));
}

export const VERDICT_CLASS = {
  'NEW LOW': 'v-new',
  STRONG: 'v-strong',
  GOOD: 'v-good',
  WAIT: 'v-wait',
  'FAKE SALE': 'v-fake',
};

export function verdictLabel(v) {
  return v === 'NEW LOW' ? '★ NEW LOW' : v;
}
