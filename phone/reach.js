(only) => {
  // Every control of the page that shows: is it the thing a finger meets there, or does something else lie over it?
  const seen = (e) => e.getClientRects().length && e.checkVisibility({ visibilityProperty: true }) && !e.closest('[inert]');
  const over = [...document.querySelectorAll('.modal-overlay, .ask, .sheet, .day-card')].filter(seen).pop();
  const roots = only ? [...document.querySelectorAll(only)] : over ? [over] : [...[...document.querySelectorAll('.month-page, .wide-field, .phone-page')].filter(seen).slice(-1), ...document.querySelectorAll('.wide-day, .wide-bar'), ...(document.querySelector('.looking') ? [...document.querySelectorAll('.looking')] : []), document.querySelector('.dock')].filter(Boolean);
  const name = (e) => { const c = (typeof e.className === 'string' ? e.className : e.className?.baseVal ?? '').trim().split(/\s+/).filter(Boolean).slice(0, 2).join('.'); return e.tagName.toLowerCase() + (c ? '.' + c : ''); };
  const said = (e) => (e.getAttribute('aria-label') || e.innerText || e.textContent || e.placeholder || e.type || '').trim().replace(/\s+/g, ' ').slice(0, 34);
  const WHAT = 'button, a[href], input, select, textarea, label, summary, [role=slider], [role=switch], [role=radio], [role=tab]';
  const all = [...new Set(roots.flatMap((r) => [...r.querySelectorAll(WHAT)]))].filter((e) => seen(e) && !e.disabled && !(e.matches('input') && (e.closest('label') || e.type === 'file')) && !(e.matches('label') && !e.control)), bad = [], small = [];
  const mine = (e, h) => !!h && (e === h || e.contains(h) || h.closest('label')?.control === e || (e.matches('label') && h === e.control));
  const was = [...document.querySelectorAll('*')].filter((e) => e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth).map((e) => [e, e.scrollTop, e.scrollLeft]);
  for (const e of all) {
    const first = e.getBoundingClientRect(); if (first.width < 6 || first.height < 6) continue;
    if (!e.closest('.dock')) e.scrollIntoView({ block: 'center', inline: 'nearest' });
    const r = e.getBoundingClientRect(), x0 = Math.max(r.left, 0), x1 = Math.min(r.right, innerWidth), y0 = Math.max(r.top, 0), y1 = Math.min(r.bottom, innerHeight); if (x1 - x0 < 4 || y1 - y0 < 4) continue;
    const by = new Map(); let n = 0, got = 0, hole = 0; const round = parseFloat(getComputedStyle(e).borderTopLeftRadius) >= Math.min(r.width, r.height) * 0.4 || /%$/.test(getComputedStyle(e).borderTopLeftRadius);
    for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { if (round && Math.hypot(i - 4, j - 4) > 4.2) continue; const h = document.elementFromPoint(x0 + ((i + 0.5) / 9) * (x1 - x0), y0 + ((j + 0.5) / 9) * (y1 - y0)); n++; if (mine(e, h)) got++; else if (!h || h.contains(e)) hole++; else by.set(h, (by.get(h) ?? 0) + 1); }
    // The middle of its words is where a finger goes first.
    const words = []; const w = document.createTreeWalker(e, 4); while (w.nextNode()) { if (!w.currentNode.data.trim()) continue; const q = document.createRange(); q.selectNodeContents(w.currentNode); const b = q.getBoundingClientRect(); if (b.width > 3 && b.height > 3) words.push(b); }
    const shut = words.filter((b) => { const x = (b.left + b.right) / 2, y = (b.top + b.bottom) / 2; if (x < 0 || x > innerWidth || y < 0 || y > innerHeight) return false; const h = document.elementFromPoint(x, y); return !mine(e, h); }).length;
    const mid = mine(e, document.elementFromPoint((x0 + x1) / 2, (y0 + y1) / 2)), lost = n - got - hole, most = [...by].sort((a, b) => b[1] - a[1])[0];
    if (!mid || shut || got / n < 0.5 || lost / n > 0.34) bad.push(`${name(e)} "${said(e)}" ${Math.round(x1 - x0)}x${Math.round(y1 - y0)} reached ${Math.round((100 * got) / n)}%${mid ? '' : ' NOT IN THE MIDDLE'}${shut ? ' WORDS COVERED' : ''}${most ? ` under ${name(most[0])} "${said(most[0]).slice(0, 18)}" ${Math.round((100 * lost) / n)}%` : ''}`);
    else if (Math.min((x1 - x0), (y1 - y0)) < 24) small.push(`${name(e)} "${said(e)}" ${Math.round(x1 - x0)}x${Math.round(y1 - y0)}`);
  }
  for (const [e, t, l] of was) { e.scrollTop = t; e.scrollLeft = l; }
  return JSON.stringify({ n: all.length, bad: [...new Set(bad)].slice(0, 30), small: [...new Set(small)].slice(0, 8) });
}
