import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as Finger } from 'react';
import { useEvents } from '../../context/EventsContext';
import { useSettings } from '../../context/SettingsContext';
import { DESIGNS, perMonth, PLAIN, shuffled, TONES } from '../../print/designs';
import { face, type Page } from '../../print/draw';
import { showAsPrinted } from '../../print/ink';
import { pageHeight, paint, PAPERS, savePdf, savePictures, Stopped, markEdge, sheetOf } from '../../print/output';
import { monthsOfYear, printMonth, settingsFor, yearToPrint, type Shown } from '../../print/pages';
import { dropPhoto, keepPhoto, keptPhotos, openPhoto, readyLogo, readyPhoto, seasonal, type Kept, type Open } from '../../print/photos';
import type { CalendarType } from '../../types';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { convertNumber, monthName, numeralsOf } from '../../utils/numberSystems';
import moonPhoto from '../../assets/moon-large.webp';
import { usePager } from '../../designs/usePager';
import { useHanging, type Printing } from '../../print/wall/useHanging';
import '../../print/wall/wall.css';
import { ButtonGroup, FormRow, Icon, Toggle } from '../ui';

interface Plan extends Shown { paper: string; /** The same design on every page, or one drawn by lot for each. */ style: 'same' | 'each'; design: string; seed: number; /** Designs picked by hand for single months. */ picks: Record<number, string>; tone: number; /** The photograph; without it the dates have the page. */ photo: boolean; bleed: boolean; name: string; phone: string; address: string; web: string }
const PLAN: Plan = { paper: 'wall', style: 'each', design: 'mist', seed: 1, picks: {}, tone: 0, photo: true, bleed: false, main: 'gregorian', beside: [], festivals: [], events: true, holidays: true, icons: true, list: false, starts: true, spans: true, colors: 'app', english: false, moon: false, sunTimes: false, moonTimes: false, name: '', phone: '', address: '', web: '' };

const CALENDARS: CalendarType[] = ['gregorian', 'hijri', 'panchang'], NAMES: Record<CalendarType, string> = { gregorian: 'Gregorian', hijri: 'Hijri', panchang: 'Panchang' };
type Saved = Partial<Plan> & { mine?: boolean; known?: boolean; others?: boolean; /** The calendars the app showed when the pages were last changed. */ app?: string };
type Shows = { primaryCalendar: CalendarType; enabledCalendars: CalendarType[] };
const showing = (app: Shows) => [app.primaryCalendar, ...CALENDARS.filter((c) => c !== app.primaryCalendar && app.enabledCalendars.includes(c))].join();
/** What was chosen before, over what the app itself shows. Once the app shows other calendars the pages follow it again. */
function planFrom(kept: Saved, app: Shows): Plan {
  const { app: then, ...all } = kept, saved: Saved = all;
  const everyday = app.primaryCalendar === 'gregorian', moved = then ? then !== showing(app) && !(everyday && then.startsWith('gregorian')) : !everyday && app.enabledCalendars.every((c) => c === app.primaryCalendar);
  if (moved) for (const part of ['main', 'beside', 'festivals', 'others', 'known'] as const) delete saved[part];
  const { mine = true, known = true, others = true, ...rest } = saved, main = rest.main ?? app.primaryCalendar, shown = CALENDARS.filter((c) => c === app.primaryCalendar || app.enabledCalendars.includes(c));
  return {
    ...PLAN, events: mine, holidays: mine, festivals: known ? shown : [], beside: others ? shown.filter((c) => c !== main) : [],
    ...(rest.design && rest.design !== 'mixed' && !rest.style ? { style: 'same' as const } : null), ...rest, main,
  };
}

/** What can be changed about the pages, a part at a time. The sheet on the wall above stays whole and in view through all of them. */
const PARTS = ['style', 'picture', 'dates', 'extras', 'contact'] as const, PART_NAMES = { style: 'Style', picture: 'Picture', dates: 'Dates', extras: 'Extras', contact: 'Contact' };

/** Where a logo is kept, beside the pictures of the months. */
const LOGO = 100;

const load = (src: string) => new Promise<HTMLImageElement>((done, fail) => { const i = new Image(); i.onload = () => done(i); i.onerror = () => fail(new Error('a picture could not be read')); i.src = src; });
const fonts = () => Promise.all([
  ...[500, 600, 700].map((w) => document.fonts.load(face('english', 40, w), 'Ag 09')), document.fonts.load(face('english', 40, 400, true), 'Ag'),
  ...[400, 700].flatMap((w) => [document.fonts.load(face('urdu', 40, w), 'رجب ۱'), document.fonts.load(face('arabic', 40, w), 'رجب')]), ...[400, 700].map((w) => document.fonts.load(face('hindi', 40, w), 'पौष १')),
]);

export function PrintPage() {
  const { settings: app } = useSettings(), { events, google: { reach } } = useEvents();
  const [saved, setPlan] = useLocalStorage<Saved>('calendar-print-v2', {}), plan = useMemo(() => planFrom(saved, app), [saved, app]);
  const { main, beside, english } = plan, settings = useMemo(() => settingsFor(app, { main, beside, english }), [app, main, beside, english]);
  const [all, setAll] = useState<'one' | 'all'>('all');
  const [year, setYear] = useState(() => yearToPrint(settings, new Date()));
  const [at, setAt] = useState(0), [part, setPart] = useState<(typeof PARTS)[number] | 'paper'>('style');
  const [photos, setPhotos] = useState<Map<number, Kept>>(new Map());
  const [ready, setReady] = useState<{ moon: HTMLImageElement; pictures: Map<string, HTMLImageElement> } | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [said, setSaid] = useState<{ ok: boolean; text: string; open?: () => void } | null>(null);
  const stop = useRef(false), halt = useRef<(() => void) | null>(null), badge = useRef<HTMLInputElement>(null), chosen = useRef<HTMLInputElement>(null), drag = useRef<{ x: number; y: number; from: Kept } | null>(null), body = useRef<HTMLDivElement>(null);
  const [printing, setPrinting] = useState<Printing | null>(null), [stopping, setStopping] = useState(false), [filed, setFiled] = useState(false);
  const change = (part: Partial<Plan>) => { setSaid(null); setPlan({ ...plan, ...part, app: showing(app) }); };
  const toggled = (list: CalendarType[], c: CalendarType, on: boolean) => CALENDARS.filter((x) => (x === c ? on : list.includes(x)));

  const paper = PAPERS.find((p) => p.id === plan.paper) ?? PAPERS[1], tone = TONES[plan.tone] ?? TONES[0];
  const whole = useMemo(() => sheetOf(paper, plan.bleed), [paper, plan.bleed]);
  const { moon, name, phone, address, web } = plan;
  const months = useMemo(() => monthsOfYear(settings, year), [settings, year]), index = Math.min(at, months.length - 1);
  // A year that lies far off needs its Google events too.
  useEffect(() => { reach(months[0]); reach(months[months.length - 1]); }, [reach, months]);
  const month = useMemo(() => printMonth(months[index], index, app, events, plan), [months, index, app, events, plan]);
  const { style, picks, seed } = plan, one = DESIGNS.some((d) => d.id === plan.design) ? plan.design : 'mist';
  const ids = useMemo(() => (style === 'same' ? [one] : shuffled(seed).concat(shuffled(seed)[0]).map((id, i) => picks[i] ?? id)), [style, one, seed, picks]);
  const design = useMemo(() => (plan.photo ? perMonth(ids) : PLAIN), [ids, plan.photo]), now = ids[index % ids.length];

  // The page before or after this one, round the year. The sheet follows a finger the way the month does.
  const turn = useCallback((by: 1 | -1) => setAt((i) => (Math.min(i, months.length - 1) + by + months.length) % months.length), [months.length]);
  const wall = useHanging({ design: app.design, dark: app.theme === 'dark', aspect: whole.height / whole.width, blank: tone.paper, printing });
  const { track, fingers, turn: step } = usePager({ page: index, onTurn: turn, beside: false, follow: wall.follow });

  useEffect(() => {
    let on = true;
    const own = [...new Set(events.map((e) => e.imageUrl).filter((u): u is string => !!u))];
    Promise.all([load(moonPhoto), keptPhotos().catch(() => new Map<number, Kept>()), Promise.allSettled(own.map(load)), fonts()]).then(([m, kept, pictures]) => {
      if (!on) return;
      setPhotos(kept);
      setReady({ moon: m, pictures: new Map(own.flatMap((u, i) => { const p = pictures[i]; return p.status === 'fulfilled' ? [[u, p.value] as const] : []; })) });
    });
    return () => { on = false; stop.current = true; };
  }, [events]);

  const logos = useRef<{ blob: Blob; image: Promise<ImageBitmap> } | null>(null);
  const held = useRef(new Map<string | Blob, Promise<Open>>());
  const pageOf = useCallback(async (m: typeof month): Promise<Page> => {
    const kept = photos.get(m.index), from = kept?.blob ?? seasonal(months[m.index]), open = held.current;
    if (!open.has(from)) {
      // Only a few pictures are held open: twelve large ones would fill a phone.
      while (open.size > 1) open.delete(open.keys().next().value!);
      open.set(from, openPhoto(from));
    }
    const mark = photos.get(LOGO)?.blob;
    if (mark && logos.current?.blob !== mark) logos.current = { blob: mark, image: createImageBitmap(mark) };
    const photo = { ...(await open.get(from)!), zoom: kept?.zoom ?? 1, x: kept?.x ?? 0.5, y: kept?.y ?? 0.5 };
    return { owner: { name: name.trim(), phone: phone.trim(), address: address.trim(), web: web.trim(), logo: mark ? await logos.current!.image : null }, month: m, photo, height: pageHeight(paper), moonFace: ready!.moon, showMoon: moon, pictures: ready!.pictures };
  }, [photos, paper, ready, moon, months, name, phone, address, web]);

  /** One page as it will look on paper, at the size it has on this screen. */
  const show = useCallback(async (m: typeof month, width: number) => {
    const page = await pageOf(m), height = Math.round((width * whole.height) / whole.width), canvas = Object.assign(document.createElement('canvas'), { width, height }), ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    paint(ctx, design, tone, page, width, height);
    const seen = ctx.getImageData(0, 0, width, height); showAsPrinted(seen.data); ctx.putImageData(seen, 0, 0);
    if (plan.bleed) markEdge(ctx, whole.width, width, height, width / 260);
    return createImageBitmap(canvas);
  }, [pageOf, design, tone, whole, plan.bleed]);

  const { hang, across } = wall, busy = progress !== null;
  useEffect(() => {
    if (!ready || busy || !across) return;
    let on = true;
    show(month, across).then((image) => { if (on) hang(image); else image.close(); }).catch(() => undefined);
    return () => { on = false; };
  }, [month, show, ready, busy, across, hang]);

  const place = (kept: Kept, save = true) => { setPhotos((p) => new Map(p).set(index, kept)); if (save) void keepPhoto(index, kept).catch(() => undefined); };
  const add = async (files: FileList | null) => {
    const list = [...(files ?? [])];
    setSaid(null);
    for (let i = 0; i < list.length; i++) {
      const to = (index + i) % months.length;
      try {
        const kept: Kept = { blob: await readyPhoto(list[i]), zoom: 1, x: 0.5, y: 0.4 };
        setPhotos((p) => new Map(p).set(to, kept));
        await keepPhoto(to, kept);
      } catch { setSaid({ ok: false, text: `${list[i].name} could not be used. Try a JPG or PNG picture.` }); }
      if (i + 1 >= months.length) break;
    }
  };
  const photo = photos.get(index);
  const move = (e: Finger) => {
    const d = drag.current;
    if (!d) return;
    const w = e.currentTarget.clientWidth, slide = (v: number, by: number) => Math.min(1, Math.max(0, v - by / (w * 0.6)));
    place({ ...d.from, x: slide(d.from.x, e.clientX - d.x), y: slide(d.from.y, e.clientY - d.y) }, false);
  };
  const drop = () => { if (drag.current && photo) void keepPhoto(index, photo).catch(() => undefined); drag.current = null; };

  const save = async (kind: 'pdf' | 'pictures') => {
    stop.current = false; setStopping(false); setFiled(false); setSaid(null); setProgress(0);
    const list = all === 'all' ? months.map((_, i) => i) : [index], label = all === 'all' ? `${year}` : month.key, file = `calendar-${label}-${paper.id === 'a4' ? 'A4' : '12x18'}.pdf`;
    const pages = list.map((i) => printMonth(months[i], i, app, events, plan)), made = { part: 0, over: false };
    // What is seen on the wall follows what is really done: it never gets ahead of the file.
    const seen = new Promise<void>((done) => setPrinting({ pages: pages.length, page: (k) => show(pages[k], across), made, done, at: setProgress }));
    try {
      const { where, open } = await (kind === 'pdf' ? savePdf : savePictures)({
        name: file, title: `Calendar ${label}`, paper, bleed: plan.bleed, design, tone, step: (part) => { made.part = part; }, stopped: () => stop.current,
        pages: pages.map((m) => () => pageOf(m)),
      });
      made.part = 1; setFiled(true);
      // The file is there. A tap on Stop from here on only cuts short what is seen of it.
      const cut = new Promise<void>((done) => { halt.current = done; if (stop.current) done(); });
      await Promise.race([seen, cut]);
      if (list.length > 1) setAt(list[list.length - 1]);
      setSaid({ ok: true, open, text: kind === 'pdf' ? `${file} saved to ${where}` : `${list.length === 1 ? 'The picture was' : `${list.length} pictures were`} saved to ${where}` });
    } catch (error) {
      if (!(error instanceof Stopped)) setSaid({ ok: false, text: `Nothing was saved: ${(error as Error).message}` });
    } finally { made.over = true; halt.current = null; setPrinting(null); setProgress(null); }
  };

  // The panel takes the height of what is in it, and moves there; the sheet follows it.
  const [tall, setTall] = useState<number>();
  useLayoutEffect(() => {
    const e = body.current;
    if (!e) return;
    const see = () => setTall(e.offsetHeight), o = new ResizeObserver(see); see(); o.observe(e);
    return () => o.disconnect();
  }, []);
  const scroller = useRef<HTMLDivElement>(null), to = (p: typeof part) => { setSaid(null); setPart(p === part && p === 'paper' ? 'style' : p); scroller.current?.scrollTo({ top: 0 }); };
  // The style in use is always in sight, wherever it stands in the row.
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => { const e = row.current, on = e?.querySelector<HTMLElement>('[aria-checked="true"]'); if (e && on) e.scrollTo({ left: on.offsetLeft - (e.clientWidth - on.offsetWidth) / 2, behavior: 'smooth' }); }, [now, part, ready, busy, said]);

  const { language } = settings[`${main}Settings`], yearly = main === 'gregorian' ? year : <span className={language === 'english' ? undefined : `written ${language}`}>{convertNumber(year, numeralsOf(language))}</span>, only = `Only ${main === 'gregorian' ? monthName('gregorian', index + 1, 'english') : 'this month'}`;
  const page = printing && printing.pages > 1 ? Math.min(printing.pages, Math.floor((progress ?? 0) * printing.pages) + 1) : 0;
  return (
    <div ref={wall.room} className={`print-room ${wall.wide ? 'wide' : ''} ${wall.tight ? 'tight' : ''} ${wall.low ? 'low' : ''}`} style={{ '--room': `${wall.height}px` } as CSSProperties}>
      <canvas ref={wall.canvas} className="print-wall" aria-hidden />
      <div className="print-hang" ref={wall.free}>
        <div className="print-turn" {...(busy ? null : fingers)}>
          <div ref={track} role="img" aria-label={`${month.title} ${month.year} on the wall. Swipe to change the month`} />
          {/* A picture of your own is moved by dragging it; the dates below it always turn the page. */}
          {photo && design.photo && !busy && <div className="print-photo" data-own-drag style={wall.sheet} onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY, from: photo }; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop} />}
        </div>
        {wall.tight && !busy && <><button type="button" className="print-side" onClick={() => step(-1)} aria-label="Page before"><Icon name="back" size={22} /></button><button type="button" className="print-side next" onClick={() => step(1)} aria-label="Next page"><Icon name="next" size={22} /></button></>}
      </div>

      <div className="print-panel" style={{ height: tall }}><div className="print-card"><div className="print-clip"><div ref={body}>
        {busy ? <div className="print-now">
          <h3>Printing {page ? yearly : main === 'gregorian' || language === 'english' ? `${month.title} ${month.year}` : <span className={`written ${language}`}>{month.title} {month.year}</span>}</h3>
          <p>{page ? `Page ${page} of ${printing!.pages}` : `${paper.name}, ${paper.note}`}</p>
          <div className="print-progress"><progress max={1} value={progress} aria-label="Printing" /><b>{Math.round(progress * 100)}%</b></div>
          <button type="button" className="soft-button w-full" disabled={stopping} onClick={() => { stop.current = true; setStopping(true); halt.current?.(); }}>{filed ? 'It is saved. Show it now' : stopping ? 'Stopping' : 'Stop'}</button>
        </div> : said ? <div className="print-now" role="status">
          <h3>{said.ok ? 'Printed' : 'Not printed'}</h3>
          <p>{said.text}</p>
          <div className="print-last">{said.open && <button type="button" className="main-button" onClick={said.open}>Open</button>}<button type="button" className="soft-button" onClick={() => setSaid(null)}>Back to the page</button></div>
        </div> : <>
        {!wall.tight && <div className="sheet-head">
          <button type="button" onClick={() => step(-1)} aria-label="Page before"><Icon name="back" size={20} /></button>
          <b className={language}>{month.title} {month.year}</b>
          <button type="button" onClick={() => step(1)} aria-label="Next page"><Icon name="next" size={20} /></button>
        </div>}
        <ButtonGroup label="What to change" options={PARTS} value={part as (typeof PARTS)[number]} onChange={to} labels={PART_NAMES} />
        <div className="print-fade"><div className="print-parts" ref={scroller}>
      {part === 'style' && <>
      {plan.photo ? <div ref={row} className="design-row" role="radiogroup" aria-label={style === 'same' ? 'Style of every month' : `Style of ${month.title}`}>
        {DESIGNS.map((d) => (
          <button key={d.id} type="button" role="radio" aria-checked={d.id === now} onClick={() => change(style === 'same' ? { design: d.id } : { picks: { ...picks, [index]: d.id } })}>
            {ready && <Small design={d.id} tone={plan.tone} make={pageOf} month={month} />}
            <span>{d.name}</span>
          </button>
        ))}
      </div>
        : <p className="form-hint">Without a picture, the dates fill the whole page. Turn it on under Picture to choose a style.</p>}
      {plan.photo && <div className="print-each">
        <ButtonGroup label="Style of the year" options={['same', 'each'] as const} value={style} onChange={(v) => change({ style: v, design: v === 'same' ? now : plan.design })} labels={{ same: 'Same all year', each: 'Mixed' }} />
        {style === 'each' && <button type="button" className="soft-button" onClick={() => change({ seed: Math.floor(Math.random() * 9999) + 1, picks: {} })}>Shuffle</button>}
      </div>}
      </>}
      {part === 'picture' && <>
      <Toggle label="Picture" description="Without it, the dates fill the whole page" checked={plan.photo} onChange={(v) => change({ photo: v })} />
      {design.photo && (
        <div className="photo-tools">
          <input ref={chosen} type="file" accept="image/*" multiple hidden onChange={(e) => { void add(e.target.files); e.target.value = ''; }} />
          <button type="button" className="soft-button" disabled={busy} onClick={() => chosen.current?.click()}>{photo ? 'Change picture' : 'Add pictures'}</button>
          {photo && <button type="button" className="soft-button" disabled={busy} onClick={() => { setPhotos((p) => { const n = new Map(p); n.delete(index); return n; }); void dropPhoto(index).catch(() => undefined); }}>Remove</button>}
          {photo
            ? <label className="zoom"><span>Size</span><input type="range" min={1} max={3} step={0.01} value={photo.zoom} onChange={(e) => place({ ...photo, zoom: Number(e.target.value) })} /></label>
            : <p className="form-hint">Pick up to {months.length} at once. They fill the months from this one on.</p>}
          {photo && <p className="form-hint">Drag the picture on the page to move it.</p>}
        </div>
      )}
      </>}
      {part === 'dates' && <>
      <FormRow label="Year">
        <div className="stepped"><button type="button" aria-label="Year before" onClick={() => setYear(year - 1)}>−</button><output>{yearly}</output><button type="button" aria-label="Next year" onClick={() => setYear(year + 1)}>+</button></div>
      </FormRow>
      <FormRow label="Calendar"><ButtonGroup label="Calendar the pages follow" options={CALENDARS} value={main} labels={NAMES} onChange={(c) => { change({ main: c, beside: CALENDARS.filter((x) => x !== c && (x === main ? beside.length > 0 : beside.includes(x))) }); setYear(yearToPrint({ ...settings, primaryCalendar: c }, new Date())); setAt(0); }} /></FormRow>
      <FormRow label="Dates beside it">
        <div className="pick-row">{CALENDARS.filter((c) => c !== main).map((c) => <button key={c} type="button" aria-pressed={beside.includes(c)} onClick={() => change({ beside: toggled(beside, c, !beside.includes(c)) })}><Tick />{NAMES[c]}</button>)}</div>
        <p className="form-hint">{beside.length ? `Printed small under every ${NAMES[main]} date.` : `Only ${NAMES[main]} dates are printed.`}</p>
      </FormRow>
      <FormRow label="Colour of the days"><ButtonGroup options={['app', 'sunday', 'none'] as const} value={plan.colors} onChange={(v) => change({ colors: v })} labels={{ app: 'As in the app', sunday: 'Sunday red', none: 'None' }} /></FormRow>
      {[main, ...beside].some((c) => app[`${c}Settings`].language !== 'english') && <Toggle label="Everything in English" description="Names and numbers, on paper only" checked={english} onChange={(v) => change({ english: v })} />}
      {beside.length > 0 && <Toggle label="Mark where other months begin" checked={plan.starts} onChange={(v) => change({ starts: v })} />}
      {beside.length > 0 && <Toggle label="Names of the other months" description="Under the title" checked={plan.spans} onChange={(v) => change({ spans: v })} />}
      </>}
      {part === 'extras' && <>
      <Toggle label="List on the right" description="Event and holiday names beside the dates" checked={plan.list} onChange={(v) => change({ list: v })} />
      <Toggle label="My events" checked={plan.events} onChange={(v) => change({ events: v })} />
      <Toggle label="My holidays" description="Their dates are printed in red" checked={plan.holidays} onChange={(v) => change({ holidays: v })} />
      <FormRow label="Festivals and public days">
        <div className="pick-row">{CALENDARS.map((c) => <button key={c} type="button" aria-pressed={plan.festivals.includes(c)} onClick={() => change({ festivals: toggled(plan.festivals, c, !plan.festivals.includes(c)) })}><Tick />{NAMES[c]}</button>)}</div>
      </FormRow>
      <Toggle label="Small pictures beside dates" checked={plan.icons} onChange={(v) => change({ icons: v })} />
      <Toggle label="Moon on every date" checked={moon} onChange={(v) => change({ moon: v })} />
      <Toggle label="Sunrise and sunset" description={`Small, under every date, for ${settings.userLocation.name}`} checked={plan.sunTimes} onChange={(v) => change({ sunTimes: v })} />
      <Toggle label="Moonrise and moonset" checked={plan.moonTimes} onChange={(v) => change({ moonTimes: v })} />
      </>}
      {part === 'contact' && <>
      <div className="owner">
        <p className="form-hint">Printed on every page. Leave a line empty to leave it out.</p>
        <input className="field w-full" placeholder="Your name or business" aria-label="Your name or business" value={name} maxLength={60} onChange={(e) => change({ name: e.target.value })} />
        <input className="field w-full" placeholder="Phone" aria-label="Phone" type="tel" value={phone} maxLength={40} onChange={(e) => change({ phone: e.target.value })} />
        <input className="field w-full" placeholder="Address" aria-label="Address" value={address} maxLength={80} onChange={(e) => change({ address: e.target.value })} />
        <input className="field w-full" placeholder="Website" aria-label="Website" value={web} maxLength={60} onChange={(e) => change({ web: e.target.value })} />
        <input ref={badge} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) readyLogo(f).then((blob) => { const kept: Kept = { blob, zoom: 1, x: 0.5, y: 0.5 }; setPhotos((p) => new Map(p).set(LOGO, kept)); return keepPhoto(LOGO, kept); }).catch(() => setSaid({ ok: false, text: 'That logo could not be used. Try a JPG or PNG picture.' })); }} />
        <div className="photo-tools">
          <button type="button" className="soft-button" onClick={() => badge.current?.click()}>{photos.has(LOGO) ? 'Change logo' : 'Add a logo'}</button>
          {photos.has(LOGO) && <button type="button" className="soft-button" onClick={() => { setPhotos((p) => { const n = new Map(p); n.delete(LOGO); return n; }); void dropPhoto(LOGO).catch(() => undefined); }}>Remove logo</button>}
        </div>
      </div>
      </>}
      {part === 'paper' && <>
      <FormRow label="Print"><ButtonGroup options={['one', 'all'] as const} value={all} onChange={setAll} labels={{ one: only, all: `All ${months.length} months` }} /></FormRow>
      <FormRow label="Paper"><ButtonGroup options={PAPERS.map((p) => p.id)} value={paper.id} onChange={(id) => change({ paper: id })} labels={Object.fromEntries(PAPERS.map((p) => [p.id, `${p.name}, ${p.note}`]))} /></FormRow>
      <div className="tone-row" role="radiogroup" aria-label="Paper colour">
        {TONES.map((t, i) => <button key={t.name} type="button" role="radio" aria-checked={t === tone} onClick={() => change({ tone: i })}><i style={{ background: t.paper }} />{t.name}</button>)}
      </div>
      <Toggle label="3 mm extra edge for the print shop" description={plan.bleed ? `The PDF is ${whole.note}. They cut it to ${sheetOf(paper, false).note} along the dashed line in the preview, so colour reaches the edge.` : 'They trim it off, so colour reaches the edge. For the PDF only.'} checked={plan.bleed} onChange={(v) => change({ bleed: v })} />
      <button type="button" className="soft-button w-full" disabled={!ready} onClick={() => save('pictures')}>Save as {all === 'all' ? 'pictures' : 'a picture'} instead</button>
      <p className="form-hint">The PDF is full size, in CMYK colours for a printing press. Colours here are shown about as they will print.</p>
      </>}
        </div></div>
        <div className="print-go">
          <button type="button" className="print-what" aria-expanded={part === 'paper'} onClick={() => to('paper')}><small>{all === 'all' ? `All ${months.length} months` : only}</small><b>{paper.name}, {paper.note.replace(/ (cm|inches)$/, '')}</b><Icon name="open" size={18} /></button>
          <button type="button" className="main-button" disabled={!ready} onClick={() => save('pdf')}><Icon name="print" size={20} />Print as a PDF</button>
        </div>
        </>}
      </div></div></div></div>
    </div>
  );
}

const Tick = () => <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="4" strokeWidth="1.4" /><path d="M4.4 8.3l2.5 2.5 4.7-5.3" /></svg>;

/** A design at thumbnail size, with this very month in it. */
function Small({ design, tone, make, month }: { design: string; tone: number; make(m: ReturnType<typeof printMonth>): Promise<Page>; month: ReturnType<typeof printMonth> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let on = true;
    make(month).then((page) => requestAnimationFrame(() => {
      const c = ref.current, d = DESIGNS.find((x) => x.id === design)!;
      if (!on || !c) return;
      c.width = 200; c.height = Math.round((200 * page.height) / 1200);
      paint(c.getContext('2d')!, d, TONES[tone] ?? TONES[0], page, c.width, c.height);
    }));
    return () => { on = false; };
  }, [design, tone, make, month]);
  return <canvas ref={ref} width={200} height={300} />;
}
