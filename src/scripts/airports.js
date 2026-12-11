// Airport search and combobox (type to search, arrows + Enter to pick, Esc to close), shared by the globe and the form.
import AIRPORTS from '../data/airports.js';

const BOOST = 'ATL DXB DFW LHR HND DEN IST LAX ORD DEL CDG JFK CAN AMS FRA PVG SIN MAD ICN BKK DOH SFO KUL SEA BCN MUC FCO YYZ SYD MEX HKG JED RUH CAI KHI LHE ISB BOM MNL CGK AUH SHJ MAN EWR MIA BOS IAD GRU JNB NBO ADD TBS GYD ALA HEL ARN CPH OSL VIE ZRH DUB LIS ATH'.split(' ');

export function search(q) {
  q = q.trim().toLowerCase(); if (!q) return [];
  const r = [];
  for (const a of AIRPORTS) {
    const c = a[0].toLowerCase(), city = a[2].toLowerCase(), nm = a[1].toLowerCase(), co = a[3].toLowerCase();
    const sc = c === q ? 100 : city.startsWith(q) ? 60 : nm.startsWith(q) ? 50 : co.startsWith(q) ? 35 : city.indexOf(q) > 0 || nm.includes(' ' + q) ? 25 : 0;
    if (sc) r.push([sc + (a[6] ? 10 : 0) + (BOOST.includes(a[0]) ? 8 : 0), a]);
  }
  return r.sort((x, y) => y[0] - x[0]).slice(0, 8).map((x) => x[1]);
}
export const label = (a) => (a[2] || a[1]).split(',')[0].replace(/\s*\(.*$/, '') + ' (' + a[0] + ')';

export function attachAirport(inp, onPick) {
  const wrap = inp.parentNode, ul = document.createElement('ul'); let res = [], act = -1;
  ul.className = 'ac-list'; ul.tabIndex = -1; ul.setAttribute('role', 'listbox'); ul.id = inp.id + '-list'; ul.hidden = true; wrap.appendChild(ul); wrap.classList.add('ac');
  inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-autocomplete', 'list'); inp.setAttribute('aria-expanded', 'false'); inp.setAttribute('aria-controls', ul.id); inp.autocomplete = 'off';
  const close = () => { ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); inp.removeAttribute('aria-activedescendant'); act = -1; };
  const hi = (i) => { act = i; [...ul.children].forEach((li, j) => li.setAttribute('aria-selected', j === i)); if (i >= 0) inp.setAttribute('aria-activedescendant', ul.children[i].id); };
  const pick = (a) => { inp.value = label(a); inp.dataset.code = a[0]; close(); onPick && onPick(a); };
  function render() {
    res = search(inp.value); ul.innerHTML = '';
    if (!res.length) {
      if (!inp.value.trim()) return close();
      const li = document.createElement('li'); li.className = 'ac-none'; li.setAttribute('role', 'option'); li.setAttribute('aria-disabled', 'true'); li.textContent = 'No airport found. You can still type any city.'; ul.appendChild(li); ul.hidden = false; return;
    }
    res.forEach((a, i) => {
      const li = document.createElement('li'); li.id = ul.id + '-' + i; li.setAttribute('role', 'option');
      li.innerHTML = '<b></b><span class="ac-c"></span><small></small>'; li.children[0].textContent = label(a); li.children[1].textContent = a[0]; li.children[2].textContent = a[1] + ', ' + a[3];
      li.addEventListener('mousedown', (e) => { e.preventDefault(); pick(a); }); ul.appendChild(li);
    });
    ul.hidden = false; inp.setAttribute('aria-expanded', 'true'); hi(0);
  }
  inp.addEventListener('input', () => { delete inp.dataset.code; render(); });
  inp.addEventListener('focus', () => inp.select());
  inp.addEventListener('keydown', (e) => {
    if (ul.hidden) { if (e.key === 'ArrowDown') render(); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); hi(Math.min(act + 1, res.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); hi(Math.max(act - 1, 0)); }
    else if (e.key === 'Enter') { if (res[act]) { e.preventDefault(); pick(res[act]); } }
    else if (e.key === 'Escape') close();
  });
  inp.addEventListener('blur', () => setTimeout(close, 120));
  return { set(code) { const a = AIRPORTS.find((x) => x[0] === code); if (a) { inp.value = label(a); inp.dataset.code = code; } } };
}

// self-check of the ranking
console.assert(search('lond')[0]?.[0] === 'LHR' && search('pakis').length > 0, 'airport search ranking');
