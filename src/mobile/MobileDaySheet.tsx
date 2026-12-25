import type { CalendarEvent } from '../types';
import { DayDetails } from '../components/Day/DayDetails';

/** Full detail for one day, as a bottom sheet. */
export function MobileDaySheet({ date, onClose, onAddEvent, onEditEvent }: {
  date: Date; onClose: () => void; onAddEvent: () => void; onEditEvent: (e: CalendarEvent) => void;
}) {
  return (
    <div className="fixed inset-0 z-[70] flex flex-col justify-end">
      <div className="absolute inset-0 bg-black/60 animate-fade-in" onClick={onClose} />
      <div className="day-sheet" role="dialog" aria-label="Day details">
        <div className="flex justify-center pt-2 pb-1" onClick={onClose}><div className="w-10 h-1 rounded-full bg-[var(--border-accent)]" /></div>
        <button onClick={onClose} aria-label="Close" className="nav-button absolute right-4 top-4 z-10">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <div className="overflow-y-auto overscroll-contain px-4 pb-4"><DayDetails date={date} onAddEvent={onAddEvent} onEditEvent={onEditEvent} /></div>
      </div>
    </div>
  );
}
