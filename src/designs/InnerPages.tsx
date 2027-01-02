import type { ReactNode } from 'react';
import type { CalendarEvent, CalendarType, DayData, Design, UserLocation } from '../types';
import { useSettings } from '../context/SettingsContext';
import type { SunDay } from '../utils/astro';
import { useLight, useMonthAhead, type Item, type Moon } from './inner';
import { MarbleGlance } from './MarbleGlance';
import { MarbleLight } from './MarbleLight';
import { MatterDays, MatterLight, MatterMoons, MatterYear } from './MatterPages';
import { PosterDays, PosterLight, PosterMoons, PosterYear } from './PosterPages';
import { TideDays, TideLight, TideMoons, TideYear } from './TidePages';
import { TileDays, TileLight, TileMoons, TileYear } from './TilePages';
import { WallDays, WallLight, WallMoons, WallYear } from './WallPages';
import { useMonthWidth, usePageWidth, useShare } from './room';

/** The moons, the days of a list, a day's light and the year's events, each in the shape the design gives it. */
const useWide = () => Math.min(520, usePageWidth());

export function Moons({ moons, whole = false }: { moons: Moon[]; /** On a page of its own, which on its side is wider than a month. */ whole?: boolean }) {
  const { settings: { design, userLocation } } = useSettings(), month = useMonthWidth(), room = useShare(), width = whole && room.side ? room.page : month, south = userLocation.latitude < 0;
  if (design === 'tide') return <TideMoons {...{ moons, width }} />;
  if (design === 'poster') return <PosterMoons {...{ moons, width, south }} />;
  if (design === 'matter') return <MatterMoons {...{ moons, width }} />;
  return design === 'wall' ? <WallMoons {...{ moons, width, south }} /> : <TileMoons {...{ moons, width, south }} />;
}

const DAYS: Record<Exclude<Design, 'marble'>, (p: { items: Item[] }) => ReactNode> = { tide: TideDays, poster: PosterDays, matter: MatterDays, wall: WallDays, tiles: TileDays };
export function Days({ items }: { items: Item[] }) {
  const { settings: { design } } = useSettings(), Shape = DAYS[design === 'marble' ? 'matter' : design];
  return <Shape items={items} />;
}

interface GlanceProps { today: Date; date: Date; days: DayData[]; calendars: CalendarType[]; onPick: (d: Date) => void; onEdit: (e: CalendarEvent) => void }
/** Under the month: the moons to come, and what else the month has. */
export function MonthAhead(p: GlanceProps) {
  const { settings: { design } } = useSettings();
  return design === 'marble' ? <MarbleGlance {...p} /> : <Ahead {...p} design={design} />;
}
function Ahead({ design, ...p }: GlanceProps & { design: Design }) {
  const { moons, items } = useMonthAhead(p);
  return (
    <div className={`ahead ahead-${design}`}>
      <Moons moons={moons} />
      <div className="ahead-days" data-deep={design === 'tide' || undefined}>{items.length > 0 && <><h4>Also this month</h4><Days items={items} /></>}</div>
    </div>
  );
}

interface LightProps { date: Date; sun: SunDay; place: UserLocation; isToday: boolean }
export function Light(p: LightProps) {
  const { settings: { design } } = useSettings();
  return design === 'marble' ? <MarbleLight {...p} /> : <Lit {...p} design={design} />;
}
function Lit({ design, ...p }: LightProps & { design: Design }) {
  const light = useLight(p), width = useWide();
  return design === 'tide' ? <TideLight {...{ light, width }} /> : design === 'poster' ? <PosterLight {...{ light, width }} /> : design === 'matter' ? <MatterLight {...{ light, width }} /> : design === 'wall' ? <WallLight {...{ light, width }} /> : <TileLight light={light} />;
}

export function Year({ months, next, left }: { months: { key: string; title: ReactNode; items: Item[] }[]; next?: Item; left: { days: number; sundays: number; year: ReactNode } }) {
  const { settings: { design } } = useSettings(), width = useWide();
  return design === 'tide' ? <TideYear {...{ months, next }} /> : design === 'poster' ? <PosterYear {...{ months, next }} width={width} /> : design === 'matter' ? <MatterYear {...{ months, next }} /> : design === 'wall' ? <WallYear {...{ months, next, left }} /> : <TileYear {...{ months, next }} />;
}
