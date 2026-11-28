// app.js — renders the ledger, the filters, the deal pages and the
// cross-store showdowns. One page, hash routes: #/ is the ledger,
// #/compare is the showdown board, #/deal/<id> is one deal's evidence.
// Filters and sorting run live on the 56 checked deals in deals.js.
import { DEALS, CATEGORIES, STORES, CHECKED_NOTE, storeLink } from './deals.js';
import { SHOWDOWNS, bestOf, showdownGap, findShowdown } from './compare.js';
import { pctOff, saved, money, money2, scoreDeal, VERDICT_CLASS, verdictLabel } from './score.js';

const $ = (s) => document.querySelector(s);
const state = { q: '', cat: 'All', store: 'All', min: 0, verdict: 'All', sort: 'score' };

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function showTag(deal) {
  if (!deal.show) return '<span class="tag-single">single store</span>';
  const show = findShowdown(deal.show);
  const n = show ? show.prices.length : 0;
  const gap = show ? showdownGap(show) : 0;
  return '<span class="tag-best">★ BEST OF ' + n + ' STORES · SAVES ' + money(gap) + ' VS HIGHEST</span>';
}

function rowHtml(d) {
  const sc = scoreDeal(d);
  return '<tr data-id="' + d.id + '" tabindex="0">'
    + '<td><span class="score" data-s="' + sc + '">' + sc + '</span></td>'
    + '<td class="prod"><a class="pname" href="#/deal/' + d.id + '">' + esc(d.name) + '</a>'
    + '<div class="psub">' + esc(d.cat) + ' · ' + showTag(d) + '</div></td>'
    + '<td><span class="store">' + esc(d.store) + '</span></td>'
    + '<td class="sale">' + money2(d.sale) + '</td>'
    + '<td class="was">' + money2(d.was) + '</td>'
    + '<td><span class="off">−' + pctOff(d) + '%</span></td>'
    + '<td><span class="verdict ' + VERDICT_CLASS[d.verdict] + '">' + verdictLabel(d.verdict) + '</span></td>'
    + '<td class="checked">' + esc(d.checked) + '</td></tr>';
}

function cardHtml(d) {
  const sc = scoreDeal(d);
  return '<article class="card" data-id="' + d.id + '">'
    + '<div class="card-top"><span class="score">' + sc + '</span>'
    + '<span class="verdict ' + VERDICT_CLASS[d.verdict] + '">' + verdictLabel(d.verdict) + '</span>'
    + '<span class="off">−' + pctOff(d) + '%</span></div>'
    + '<h3><a href="#/deal/' + d.id + '">' + esc(d.name) + '</a></h3>'
    + '<div class="card-meta">' + esc(d.store) + ' · ' + esc(d.cat) + ' · checked ' + esc(d.checked) + '</div>'
    + '<div class="card-price"><b>' + money2(d.sale) + '</b> <s>' + money2(d.was) + '</s> <span>save ' + money(saved(d)) + '</span></div>'
    + '<div class="card-sub">' + showTag(d) + '</div></article>';
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.cat !== 'All' && d.cat !== state.cat) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (pctOff(d) < state.min) return false;
    if (state.verdict === 'New lows' && d.verdict !== 'NEW LOW') return false;
    if (state.verdict === 'Real deals' && (d.verdict === 'WAIT' || d.verdict === 'FAKE SALE')) return false;
    if (q && (d.name + ' ' + d.store + ' ' + d.cat).toLowerCase().indexOf(q) < 0) return false;
    return true;
  });
  const by = {
    score: (a, b) => scoreDeal(b) - scoreDeal(a),
    pct: (a, b) => pctOff(b) - pctOff(a),
    saved: (a, b) => saved(b) - saved(a),
    low: (a, b) => a.sale - b.sale,
    high: (a, b) => b.sale - a.sale,
  }[state.sort];
  return list.sort(by);
}

function renderStats() {
  const lows = DEALS.filter((d) => d.verdict === 'NEW LOW').length;
  const avg = Math.round(DEALS.reduce((s, d) => s + pctOff(d), 0) / DEALS.length);
  const deep = Math.max.apply(null, DEALS.map(pctOff));
  const total = DEALS.reduce((s, d) => s + saved(d), 0);
  $('#stats').innerHTML = '<span><b>' + DEALS.length + '</b> deals checked</span>'
    + '<span><b>' + lows + '</b> new lows</span>'
    + '<span><b>' + avg + '%</b> average cut</span>'
    + '<span><b>−' + deep + '%</b> deepest cut</span>'
    + '<span><b>' + STORES.length + '</b> stores</span>'
    + '<span><b>' + SHOWDOWNS.length + '</b> cross-store showdowns</span>'
    + '<span class="saved-total">Total savings in this list: <b>' + money(total) + '</b></span>';
}

function renderLedger() {
  const list = filtered();
  $('#count').textContent = list.length + ' of ' + DEALS.length + ' deals';
  $('#rows').innerHTML = list.map(rowHtml).join('')
    || '<tr><td colspan="8" class="empty">No deals match those filters. Loosen the discount or clear the search.</td></tr>';
  $('#cards').innerHTML = list.map(cardHtml).join('')
    || '<p class="empty">No deals match those filters.</p>';
}

function renderCompare() {
  $('#showdowns').innerHTML = SHOWDOWNS.map((s) => {
    const best = bestOf(s);
    const rows = s.prices.slice().sort((a, b) => a[1] - b[1]).map(([st, pr]) => {
      const isBest = st === best[0] && pr === best[1];
      return '<tr class="' + (isBest ? 'is-best' : '') + '"><td>' + esc(st) + '</td><td>' + money2(pr) + '</td>'
        + '<td>' + (isBest ? '★ BEST PRICE' : '+' + money(pr - best[1]) + ' more') + '</td></tr>';
    }).join('');
    return '<section class="show"><h3>' + esc(s.name) + '</h3>'
      + '<table class="mini"><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>'
      + '<p class="gap">Buying at ' + esc(best[0]) + ' saves <b>' + money(showdownGap(s)) + '</b> vs the highest price.</p></section>';
  }).join('');
}

function renderDeal(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) { location.hash = '#/'; return; }
  const sc = scoreDeal(d);
  const show = d.show ? findShowdown(d.show) : null;
  let cmp = '';
  if (show) {
    const best = bestOf(show);
    cmp = '<h3>Same product at other stores</h3><table class="mini"><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead><tbody>'
      + show.prices.slice().sort((a, b) => a[1] - b[1]).map(([st, pr]) => '<tr class="' + (pr === best[1] ? 'is-best' : '') + '"><td>' + esc(st) + '</td><td>' + money2(pr) + '</td><td>' + (pr === best[1] ? '★ BEST' : '+' + money(pr - best[1])) + '</td></tr>').join('')
      + '</tbody></table>';
  }
  const barW = Math.max(4, Math.round((d.sale / d.was) * 100));
  $('#detail').innerHTML = '<p class="back"><a href="#/">← Back to the ledger</a> &nbsp;·&nbsp; <a href="#/compare">All showdowns</a></p>'
    + '<h2>' + esc(d.name) + '</h2>'
    + '<div class="detail-grid"><div>'
    + '<p><span class="score big">' + sc + '</span> <span class="verdict ' + VERDICT_CLASS[d.verdict] + '">' + verdictLabel(d.verdict) + '</span></p>'
    + '<p class="big-price">' + money2(d.sale) + ' <s>' + money2(d.was) + '</s> <span class="off big">−' + pctOff(d) + '%</span></p>'
    + '<p>You save <b>' + money(saved(d)) + '</b> at ' + esc(d.store) + '. Checked <b>' + esc(d.checked) + '</b>, 28 Nov 2026.</p>'
    + '<p class="why"><b>Why this verdict:</b> ' + esc(d.why) + '</p>'
    + '<p><a class="buy" href="' + storeLink(d.store, d.name) + '" target="_blank" rel="noopener">See it at ' + esc(d.store) + ' ↗</a></p>'
    + '</div><div><h3>Sale vs usual price</h3>'
    + '<div class="hbar"><div class="hbar-was" style="width:100%">Usual ' + money2(d.was) + '</div>'
    + '<div class="hbar-sale" style="width:' + barW + '%">Sale ' + money2(d.sale) + '</div></div>'
    + '<p class="fine">The bar compares today’s sale price with the usual price the same store charged before the sale. “Was” is the store’s list price or its 30-day median where the list moved.</p>'
    + cmp + '</div></div>';
}

function route() {
  const h = location.hash || '#/';
  const ledger = $('#view-ledger'), compare = $('#view-compare'), detail = $('#view-detail');
  ledger.hidden = true; compare.hidden = true; detail.hidden = true;
  if (h.indexOf('#/deal/') === 0) { renderDeal(h.slice(7)); detail.hidden = false; }
  else if (h === '#/compare') { renderCompare(); compare.hidden = false; }
  else { renderLedger(); ledger.hidden = false; }
  window.scrollTo(0, 0);
}

function bind() {
  $('#q').addEventListener('input', (e) => { state.q = e.target.value; renderLedger(); });
  $('#store').addEventListener('change', (e) => { state.store = e.target.value; renderLedger(); });
  $('#min').addEventListener('change', (e) => { state.min = Number(e.target.value); renderLedger(); });
  $('#sort').addEventListener('change', (e) => { state.sort = e.target.value; renderLedger(); });
  document.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => {
    state.cat = b.dataset.cat;
    document.querySelectorAll('[data-cat]').forEach((x) => x.classList.toggle('on', x === b));
    renderLedger();
  }));
  document.querySelectorAll('[data-verdict]').forEach((b) => b.addEventListener('click', () => {
    state.verdict = b.dataset.verdict;
    document.querySelectorAll('[data-verdict]').forEach((x) => x.classList.toggle('on', x === b));
    renderLedger();
  }));
  document.querySelector('#rows').addEventListener('click', (e) => {
    const tr = e.target.closest('tr[data-id]');
    if (tr && !e.target.closest('a')) location.hash = '#/deal/' + tr.dataset.id;
  });
  // Deep-link a filtered view from the address bar (used by screenshots):
  // ?cat=Audio&min=40&sort=pct&verdict=New+lows
  const p = new URLSearchParams(location.search);
  if (p.get('cat')) { state.cat = p.get('cat'); }
  if (p.get('store')) { state.store = p.get('store'); }
  if (p.get('min')) { state.min = Number(p.get('min')); }
  if (p.get('verdict')) { state.verdict = p.get('verdict'); }
  if (p.get('sort')) { state.sort = p.get('sort'); }
  if (p.get('q')) { state.q = p.get('q'); $('#q').value = state.q; }
  if (state.cat !== 'All') document.querySelectorAll('[data-cat]').forEach((x) => x.classList.toggle('on', x.dataset.cat === state.cat));
  if (state.verdict !== 'All') document.querySelectorAll('[data-verdict]').forEach((x) => x.classList.toggle('on', x.dataset.verdict === state.verdict));
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  set('store', state.store); set('min', String(state.min)); set('sort', state.sort);
  window.addEventListener('hashchange', route);
  renderStats();
  route();
}

bind();
