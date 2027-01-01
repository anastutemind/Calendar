() => {
  const top = document.querySelector('.modal-overlay'), W = innerWidth, H = innerHeight, bad = new Map();
  const roots = top ? [top] : [...[...document.querySelectorAll('.month-page, .phone-page')].filter((e) => e.getClientRects().length && !e.closest('[inert]')).slice(-1), document.querySelector('.dock')].filter(Boolean);
  const cs = new Map(), style = (e) => { let s = cs.get(e); if (!s) cs.set(e, (s = getComputedStyle(e))); return s; };
  const named = (e) => { const c = (typeof e.className === 'string' ? e.className : e.className?.baseVal ?? '').trim().split(/\s+/).filter(Boolean).slice(0, 2).join('.'); return e.tagName.toLowerCase() + (c ? '.' + c : ''); };
  const say = (kind, e, note, px) => { const p = e.parentElement, k = `${kind} ${p ? named(p) + '>' : ''}${named(e)}`, was = bad.get(k); if (!was || px > was.px) bad.set(k, { px, note, n: (was?.n ?? 0) + 1 }); else was.n++; };
  const dock = top ? null : document.querySelector('.dock')?.getBoundingClientRect(), fixed = top ? null : document.querySelector('.phone-page:not([inert]) .page-head')?.getBoundingClientRect(), bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--status-bar')) || 0;
  const rolled = (r, e) => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { if (!/auto|scroll/.test(style(a).overflowY + style(a).overflowX)) continue; const b = a.getBoundingClientRect(), m = style(a).maskImage !== 'none' ? 20 : 1; if (r.top < b.top + (a.scrollTop > 1 ? m : -40) || r.bottom > b.bottom - (a.scrollTop < a.scrollHeight - a.clientHeight - 1 ? m : -40) || r.right < b.left + 2 || r.left > b.right - 2) return true; } return false; };
  const inView = (r, e) => !rolled(r, e) && r.bottom > bar && r.top < (dock && !e.closest('.dock') ? dock.top : H) && r.right > 0 && r.left < W && !(fixed && !e.closest('.page-head') && r.top < fixed.bottom);
  const shown = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true }) && !e.closest('[inert]');
  const solid = (c) => c && c !== 'transparent' && !/, 0\)$|\/ 0\)$/.test(c);
  const ctx = document.createElement('canvas').getContext('2d');
  // How far what is painted goes past the edge of the boxes that cut.
  const cutBy = (e, r, kind, least = 0.4) => {
    for (let a = e.parentElement, from = e; a && a !== document.body; from = a, a = a.parentElement) {
      if (style(from).position === 'fixed') break;
      const s = style(a); if (s.overflowX === 'visible' && s.overflowY === 'visible') continue;
      const b = a.getBoundingClientRect(), x0 = b.left + a.clientLeft, y0 = b.top + a.clientTop, x1 = b.right - a.clientLeft, y1 = b.bottom - a.clientTop;
      const rollX = /auto|scroll/.test(s.overflowX) && a.scrollWidth > a.clientWidth + 1, rollY = /auto|scroll/.test(s.overflowY) && a.scrollHeight > a.clientHeight + 1;
      const over = [s.overflowX !== 'visible' && !rollX ? x0 - r.left : 0, s.overflowX !== 'visible' && !rollX ? r.right - x1 : 0, s.overflowY !== 'visible' && (!rollY || a.scrollTop < 1) ? y0 - r.top : 0, s.overflowY !== 'visible' && !rollY ? r.bottom - y1 : 0], most = Math.max(...over);
      if (most > least && most < 30 && most < Math.max(r.right - r.left, r.bottom - r.top)) say(kind, e, `${['left', 'right', 'top', 'bottom'][over.indexOf(most)]} ${most.toFixed(1)} by ${named(a)} "${(e.textContent || '').trim().slice(0, 24)}"`, most);
    }
  };
  const things = [];
  for (const root of roots) for (const e of root.querySelectorAll('*')) {
    if (e.closest('canvas, video, .disc, .turn-name') || !shown(e)) continue;
    const r = e.getBoundingClientRect(); if (r.width < 0.5 || r.height < 0.5 || !inView(r, e)) continue;
    const s = style(e), svg = e.closest('svg');
    if (svg && e !== svg) {
      if (!/^(circle|path|rect|line|ellipse|polyline|polygon)$/.test(e.tagName)) continue;
      if (e.closest('defs, clipPath, mask, pattern')) continue;
      const stroke = s.stroke !== 'none' ? (parseFloat(s.strokeWidth) || 0) * (e.getScreenCTM()?.a || 1) / 2 : 0;
      const p = { left: r.left - stroke, right: r.right + stroke, top: r.top - stroke, bottom: r.bottom + stroke };
      if (style(svg).overflowX !== 'visible') { const b = svg.getBoundingClientRect(), o = [b.left - p.left, p.right - b.right, b.top - p.top, p.bottom - b.bottom], m = Math.max(...o); if (m > 0.4 && m < 30) say('svg cut', e, `${['left', 'right', 'top', 'bottom'][o.indexOf(m)]} ${m.toFixed(1)} in ${named(svg)}`, m); }
      if (/^(circle)$/.test(e.tagName) && r.width < 20 && r.width > 1.5) things.push({ e, r: p, what: named(e) + (s.stroke !== 'none' && s.fill === 'none' ? ' ring' : ''), mark: 1 });
      continue;
    }
    // Rings, frames and plates, with what they paint outside themselves.
    let out = 0; for (const part of s.boxShadow === 'none' ? [] : s.boxShadow.split(/,(?![^(]*\))/)) { if (/inset/.test(part)) continue; const n = part.replace(/(rgba?|color|oklab|lab)\([^)]*\)/g, '').match(/-?[\d.]+px/g)?.map(parseFloat); if (n && n[2] === 0) out = Math.max(out, n[3] + Math.max(Math.abs(n[0]), Math.abs(n[1]))); }
    if (s.outlineStyle !== 'none') out = Math.max(out, parseFloat(s.outlineWidth) + parseFloat(s.outlineOffset));
    const framed = ['Top', 'Right', 'Bottom', 'Left'].some((k) => parseFloat(s[`border${k}Width`]) > 0 && solid(s[`border${k}Color`]) && s[`border${k}Style`] !== 'none'), plate = solid(s.backgroundColor) || s.backgroundImage !== 'none';
    const drawn = { left: r.left - out, right: r.right + out, top: r.top - out, bottom: r.bottom + out };
    if (out || framed || plate) cutBy(e, drawn, 'box cut', 0.6);
    if (e === svg && r.width < 60 && s.overflowX !== 'visible') { cutBy(e, r, 'icon cut', 0.6); if (r.width < 40) things.push({ e, r, what: 'icon ' + named(e), mark: 1, icon: 1 }); }
    if (e.tagName === 'IMG' && r.width < 40) things.push({ e, r, what: 'img', mark: 1, icon: 1 });
    if (s.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1 && e.textContent.trim()) say('shortened', e, `"${e.textContent.trim().slice(0, 40)}"`, e.scrollWidth - e.clientWidth);
    for (const n of e.childNodes) {
      if (n.nodeType !== 3 || !n.data.trim()) continue;
      const range = document.createRange(); range.selectNodeContents(n); const lines = [...range.getClientRects()].filter((q) => q.width > 0.5 && (s.overflowY === 'visible' || q.top < r.bottom - 2)); if (!lines.length) continue;
      const scale = e.offsetWidth ? r.width / e.offsetWidth || 1 : 1; ctx.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; ctx.letterSpacing = s.letterSpacing === 'normal' ? '0px' : s.letterSpacing; ctx.direction = s.direction; ctx.textAlign = 'left';
      const text = s.textTransform === 'uppercase' ? n.data.trim().toUpperCase() : n.data.trim(), m = ctx.measureText(text), a = m.fontBoundingBoxAscent, d = m.fontBoundingBoxDescent;
      if (lines.length === 1 && Math.abs(scale - 1) < 0.02) {
        const q = lines[0], base = q.top + (q.height - a - d) / 2 + a, ink = { left: q.left - m.actualBoundingBoxLeft, right: q.left + m.actualBoundingBoxRight, top: base - m.actualBoundingBoxAscent, bottom: base + m.actualBoundingBoxDescent };
        if (s.overflowX !== 'visible') { ink.right = Math.min(ink.right, r.right); ink.left = Math.max(ink.left, r.left); }
        cutBy(e, ink, 'letters cut', 0.7);
        things.push({ e, r: ink, what: `"${text.slice(0, 22)}"`, text: 1 });
        // How the letters stand in what holds them.
        for (let h = e, up = 0; h && up < 3 && root.contains(h); h = h.parentElement, up++) {
          const k = style(h); if (!(solid(k.backgroundColor) || ['Top', 'Left'].every((z) => parseFloat(k[`border${z}Width`]) > 0 && solid(k[`border${z}Color`])))) continue;
          const b = h.getBoundingClientRect(); if (b.width > W - 8 && b.height > 90) break;
          const g = [ink.left - b.left, b.right - ink.right, ink.top - b.top, b.bottom - ink.bottom], least = Math.min(...g);
          if (least < 1.6 && least > -20) say('tight in', h, `${['left', 'right', 'top', 'bottom'][g.indexOf(least)]} ${least.toFixed(1)} "${text.slice(0, 20)}"`, 2 - least);
          const alone = h.textContent.trim() === n.data.trim() && !h.querySelector('svg, img');
          if (alone && b.height < 64 && !/[gjpqyQ,]/.test(text) && Math.abs(g[2] - g[3]) > 3.2) say('not in the middle of', h, `above ${g[2].toFixed(1)} below ${g[3].toFixed(1)} "${text.slice(0, 20)}"`, Math.abs(g[2] - g[3]));
          if (alone && k.textAlign === 'center' && Math.abs(g[0] - g[1]) > 2.4) say('not in the centre of', h, `left ${g[0].toFixed(1)} right ${g[1].toFixed(1)} "${text.slice(0, 20)}"`, Math.abs(g[0] - g[1]));
          break;
        }
      } else if (lines.length > 1) for (const q of lines) things.push({ e, r: { left: q.left, right: q.right, top: q.top + q.height * 0.18, bottom: q.bottom - q.height * 0.2 }, what: `"${text.slice(0, 22)}"`, text: 1, many: 1 });
    }
    // A bare line of one or two pixels.
    if (!e.childElementCount && !e.textContent && plate && (r.width <= 2 || r.height <= 2)) things.push({ e, r, what: 'line ' + named(e), line: 1 });
  }
  // What touches or lies over something else.
  things.sort((a, b) => a.r.top - b.r.top);
  for (let i = 0; i < things.length; i++) for (let j = i + 1; j < things.length; j++) {
    const a = things[i], b = things[j]; if (b.r.top > a.r.bottom + 1.3) break;
    if (a.e === b.e || a.e.contains(b.e) || b.e.contains(a.e) || (a.line && b.line) || (a.icon && b.mark && !b.icon && a.e.contains(b.e))) continue;
    if (a.mark && b.mark && !a.icon && !b.icon && a.e.closest('svg') !== b.e.closest('svg')) { /* still looked at */ } else if (a.e.closest('svg') && a.e.closest('svg') === b.e.closest('svg') && !/ring/.test(a.what + b.what)) continue;
    const x = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), y = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (/ring/.test(a.what + b.what) && a.mark && b.mark) { const c = (q) => [(q.left + q.right) / 2, (q.top + q.bottom) / 2, (q.right - q.left) / 2], [ax, ay, ar] = c(a.r), [bx, by, br] = c(b.r), gap = Math.hypot(ax - bx, ay - by) - ar - br; if (gap < 0.8 && Math.hypot(ax - bx, ay - by) > 1) say('ring near', a.e, `${gap.toFixed(1)} ${b.what}`, 2 - gap); continue; }
    const inline = a.text && b.text && a.e.parentElement === b.e.parentElement;
    if (x > 0.7 && y > 0.7) say('over', a.e, `${a.what} / ${b.what} ${named(b.e)} ${x.toFixed(1)}x${y.toFixed(1)}`, Math.min(x, y));
    else if (!inline && x > -1.2 && y > -1.2 && (x > 1 || y > 1)) say('touches', a.e, `${a.what} / ${b.what} ${named(b.e)} ${x.toFixed(1)}x${y.toFixed(1)}`, 1.3 + Math.min(x, y));
  }
  for (const e of document.querySelectorAll('.phone-page, .under-clock, .month-picker, .event-form')) if (e.scrollWidth - e.clientWidth > 0 && !/hidden|clip/.test(style(e).overflowX) && e.clientWidth) say('slides sideways', e, `${e.scrollWidth - e.clientWidth}px`, 9);
  // Where things begin and end at the sides of the page.
  const sides = (k) => { const c = {}; for (const t of things) { if (t.e.closest('.dock')) continue; const v = k === 'l' ? t.r.left : W - t.r.right; if (v > -2 && v < 46) { const q = Math.round(v); (c[q] ??= []).push(t); } } return Object.entries(c).map(([v, l]) => `${v}:${l.length}${l.length < 3 ? '(' + l[0].what.slice(0, 14) + ')' : ''}`).join(' '); };
  return JSON.stringify({ edges: `L ${sides('l')} | R ${sides('r')}`, bad: [...bad].map(([k, v]) => `${k} x${v.n}: ${v.note}`).slice(0, 60) });
}
