import { WhenField } from '../WhenField';
import { useMemo, useRef, useState, type ChangeEvent, type CSSProperties, type FormEvent } from 'react';
import type { CalendarEvent, CalendarType } from '../../types';
import { useEvents } from '../../context/EventsContext';
import { HERE, type Only } from '../../context/useGoogle';
import { useSettings } from '../../context/SettingsContext';
import { AHEAD, byMoon, canSplit } from '../../utils/google';
import { Ask, Seats } from '../../designs/SyncParts';
import { GoogleEvent, usePlaces } from './GoogleEvent';
import { readsOn } from '../../designs/words';
import { addDays } from '../../utils/hijriCalendar';
import { describeDay, parseISODateString, toISODateString } from '../../utils/monthView';
import { ownCalendar } from '../../utils/ownCalendar';
import { ALL_CALENDARS } from '../../utils/settings';
import { Written } from '../../designs/Written';
import { ImageCropperModal } from '../ImageCropper';
import { ButtonGroup, ColorPicker, Icon, Toggle } from '../ui';
import { AlertFields } from './AlertFields';
import { EventFace, StonesFor, WeekPick } from '../../designs/EventParts';
import { Part } from '../../designs/Part';
import { useShare } from '../../designs/room';
import { Half } from '../../designs/Half';
import { useHalves } from '../../designs/halves';
import { LEADS, nextEvent } from '../../utils/alerts';

interface EventModalProps {
  /** On a phone the form opens with the day, drawn as the design draws it. */
  phone?: boolean;
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date | null;
  editEvent?: CalendarEvent | null;
}

const EMOJI_LIST = [
  '🎂', '🎉', '🎊', '🎁', '💝', '❤️', '💕', '🌹', '🌸', '🌺',
  '⭐', '🌟', '✨', '🔔', '📅', '📌', '🏠', '🏢', '✈️', '🚗',
  '🎓', '📚', '💼', '💰', '🏆', '🎖️', '🎯', '🎪', '🎭', '🎬',
  '🍰', '🎂', '🥂', '🍾', '🎈', '🪅', '🎇', '🎆', '🕯️', '💐',
  '👶', '👧', '👦', '👨', '👩', '👴', '👵', '👪', '💑', '💏',
  '🌙', '☀️', '🕌', '🕉️', '☪️', '✝️', '☸️', '🛕', '⛪', '🕍',
  '🤲', '📿', '🪔', '🎑', '🏮', '🧧', '🎋', '🎍', '🎎', '🎏',
];

/** Mounted fresh each time it opens, so the form always starts from the right event. */
export function EventModal(props: EventModalProps) {
  if (!props.isOpen) return null;
  return props.editEvent?.google?.fixed ? <GoogleEvent {...props} event={props.editEvent} /> : <EventForm key={props.editEvent?.id ?? 'new'} {...props} />;
}

function EventForm({ phone = false, onClose, selectedDate, editEvent }: EventModalProps) {
  const { settings } = useSettings();
  const { addEvent, updateEvent, deleteEvent } = useEvents();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const kept = editEvent?.google, places = usePlaces(), colorOf = (key: string) => places.find((p) => p.id === key)?.color ?? '#dcae58';
  const [to, setTo] = useState(kept?.calendar ?? (editEvent ? HERE : places.find((p) => p.first)?.id ?? HERE)), [asking, setAsking] = useState<'save' | 'delete' | null>(null);

  const [title, setTitle] = useState(editEvent?.title ?? '');
  const [date, setDate] = useState(editEvent?.date ?? toISODateString(selectedDate ?? new Date()));
  const [holiday, setHoliday] = useState(editEvent?.holiday ?? false);
  const [time, setTime] = useState(editEvent?.time ?? '');
  const [alerts, setAlerts] = useState<number[]>(editEvent?.alerts ?? []);
  const [ring, setRing] = useState(editEvent?.ring ?? false);
  const [emoji, setEmoji] = useState(editEvent?.emoji);
  const [imageUrl, setImageUrl] = useState(editEvent?.imageUrl);
  const [color, setColor] = useState(editEvent?.color || colorOf(to));
  // A colour that nobody picked is that of the calendar the event goes to.
  const moveTo = (key: string) => { if (color === colorOf(to)) setColor(colorOf(key)); setTo(key); };
  const [recurring, setRecurring] = useState<CalendarEvent['recurring']>(kept ? (kept.again && kept.again !== 'other' ? kept.again : 'none') : editEvent?.recurring ?? 'none');
  const [calendarType, setCalendarType] = useState<CalendarType>(editEvent?.calendarType ?? settings.primaryCalendar);
  // With the Gregorian calendar hidden an event comes back by one of those on show. One that was saved by another keeps it, and shows it.
  const byDate = (r?: string) => r === 'monthly' || r === 'yearly', savedBy = editEvent && byDate(kept ? kept.again : editEvent.recurring) ? editEvent.calendarType : null;
  const own = ownCalendar(settings), choices = own ? ALL_CALENDARS.filter((c) => settings.enabledCalendars.includes(c) || c === savedBy) : ALL_CALENDARS;
  const comeBack = (r: CalendarEvent['recurring']) => { if (own && !savedBy && !byDate(recurring) && byDate(r)) setCalendarType(own); setRecurring(r); };
  const [description, setDescription] = useState(editEvent?.description ?? '');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showImageCropper, setShowImageCropper] = useState(false);
  const [tempImageData, setTempImageData] = useState<string>('');

  // On its side what it is and when stand at the left, and how it comes back and looks at the right.
  const two = !!useHalves() && phone;
  const split = !!editEvent && canSplit(editEvent);
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;
    if (split) setAsking('save'); else save();
  };
  const save = (only: Only = 'all') => {
    // Short leads belong to a time; without one they are dropped.
    const told = alerts.filter((a) => time || LEADS.find((l) => l.minutes === a)?.allDay);
    const eventData = {
      time: time || undefined,
      alerts: told.length ? told : undefined,
      ring: (told.length > 0 && ring) || undefined,
      title: title.trim(),
      date,
      holiday: holiday || undefined,
      emoji,
      imageUrl,
      color,
      recurring,
      calendarType,
      description: description.trim() || undefined,
    };

    if (editEvent) {
      // How it comes back stays as it is where only Google Calendar can change it, and for a single occurrence.
      const { recurring: _again, calendarType: _by, ...rest } = eventData; void _again; void _by;
      updateEvent(editEvent.id, kept?.again === 'other' || only === 'one' ? rest : eventData, { only, to });
    } else {
      addEvent(eventData, to);
    }

    onClose();
  };

  const done = (only: Only) => { if (asking === 'save') { save(only); return; } deleteEvent(editEvent!.id, only); onClose(); };
  const handleDelete = () => {
    if (kept) setAsking('delete');
    else if (editEvent && window.confirm('Delete this event?')) {
      deleteEvent(editEvent.id);
      onClose();
    }
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempImageData(reader.result as string);
        setShowImageCropper(true);
      };
      reader.readAsDataURL(file);
    }
    // Reset input so same file can be selected again
    e.target.value = '';
  };

  const handleCroppedImage = (croppedImage: string) => {
    setImageUrl(croppedImage);
    setEmoji(undefined); // Clear emoji when image is set
    setShowImageCropper(false);
    setTempImageData('');
  };

  const handleEditImage = () => {
    if (imageUrl) {
      setTempImageData(imageUrl);
      setShowImageCropper(true);
    }
  };

  const handleEmojiSelect = (selectedEmoji: string) => {
    setEmoji(selectedEmoji);
    setImageUrl(undefined); // Clear image when emoji is set
    setShowEmojiPicker(false);
  };


  // While the date is being changed it can be empty for a moment.
  const [now] = useState(() => toISODateString(new Date())), iso = date || now, day = parseISODateString(iso), shown = describeDay(parseISODateString(iso), [], settings);
  const week = Array.from({ length: 7 }, (_, i) => addDays(day, i - ((day.getDay() - settings.firstDayOfWeek + 7) % 7)));
  const step = (by: number) => setDate(toISODateString(addDays(day, by)));
  // Shown before it is saved, since a date that follows the moon lands somewhere else every year.
  const next = useMemo(() => {
    if (recurring === 'none' || !date) return null;
    const first = parseISODateString(date), now = new Date(), from = date >= toISODateString(now) ? addDays(first, 1) : now;
    return nextEvent([{ id: '', title: '', date, recurring, calendarType } as CalendarEvent], from, settings, 400)?.date ?? null;
  }, [date, recurring, calendarType, settings]);

  // On its side the form has two halves, in the designs that are made so: when it is, and how it comes back.
  const halves = phone && (settings.design === 'tide' || settings.design === 'wall'), beside = useShare().side && halves;
  const note = <label className="form-note"><h3>Note</h3><textarea value={description} onChange={(e) => setDescription(e.target.value)} className="field" rows={3} placeholder="Anything to remember" /></label>;
  const looks = (
    <section className="own-look">
      <h3>Colour and picture</h3>
      <ColorPicker label="Colour of the event" value={color} onChange={setColor} />
      <div className="icon-row">
        <div className="icon-well">
          {emoji && <span className="text-2xl">{emoji}</span>}
          {imageUrl && <img src={imageUrl} alt="Event icon" />}
          {!emoji && !imageUrl && <small>None</small>}
        </div>
        <button type="button" onClick={() => setShowEmojiPicker(!showEmojiPicker)} aria-expanded={showEmojiPicker} className="soft-button">Icon</button>
        <button type="button" onClick={() => fileInputRef.current?.click()} className="soft-button">Photo</button>
        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        {imageUrl && <button type="button" onClick={handleEditImage} className="soft-button">Edit</button>}
        {(emoji || imageUrl) && <button type="button" onClick={() => { setEmoji(undefined); setImageUrl(undefined); }} className="plain-button">Clear</button>}
      </div>
      {showEmojiPicker && <div className="emoji-grid">{EMOJI_LIST.map((e, i) => <button key={i} type="button" onClick={() => handleEmojiSelect(e)}>{e}</button>)}</div>}
      <div className="event-preview" style={{ '--own': color } as CSSProperties}>{emoji} {title || 'Event title'}</div>
    </section>
  );
  return (
    <div className="modal-overlay form-overlay">
      <div className="event-form" role="dialog" aria-modal="true" aria-label={editEvent ? 'Change event' : 'New event'}>
        <header className="form-top">
          <div className="form-bar"><button type="button" className="round" onClick={onClose} aria-label="Close without saving"><Icon name="close" size={24} /></button><h2>{editEvent ? 'Change event' : 'New event'}</h2><button type="submit" form="event-form" className="form-save">Save</button></div>
          <EventFace phone={phone} day={day} date={date} onDate={setDate} time={time} color={color} holiday={holiday} onStep={step} picture={emoji ?? (imageUrl && <img src={imageUrl} alt="" />)}>
          <label><span>What is it?</span><input form="event-form" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Dad’s birthday" required /></label>
          </EventFace>
        </header>

        <form id="event-form" onSubmit={handleSubmit}>
          <Part of="form-when" on={halves}>
          <Half on={two}>
          <section>
            <div className="form-head"><h3>{editEvent && !kept && editEvent.recurring !== 'none' ? 'First date' : 'When'}</h3>{!(phone && settings.design === 'tiles') && <WhenField type="date" aria-label="Date" value={date} onValue={setDate} required />}</div>
            <WeekPick phone={phone} week={week} date={date} onDate={setDate} onStep={step} />
          </section>

          {places.length > 1 && (kept?.again
            ? <p className="saved-in"><Icon name="sync" size={18} /><span>Saved in {kept.name}, in Google Calendar</span></p>
            : <section className="save-in"><h3>Save in</h3><Seats label="Save in" options={places} value={to} onChange={moveTo} /></section>)}

          <AlertFields already={kept?.alerted} day={phone ? day : undefined} time={time} alerts={alerts} ring={ring} onTime={setTime} onAlerts={setAlerts} onRing={setRing} />
            {two && note}
            </Half>
          </Part>

          <Part of="form-more" on={halves}>
            <Half on={two}>
          {kept?.again === 'other' ? <section className="repeat"><h3>Comes back</h3><p className="form-hint">In a way of its own that was set in Google Calendar, and is changed there.</p></section> : <section className="repeat">
            <h3>Comes back</h3>
            {phone && <StonesFor n={4} at={['none', 'weekly', 'monthly', 'yearly'].indexOf(recurring ?? 'none')} />}
            <ButtonGroup label="Comes back" options={['none', 'weekly', 'monthly', 'yearly'] as const} value={recurring} onChange={comeBack} labels={{ none: 'Never', weekly: 'Weekly', monthly: 'Monthly', yearly: 'Yearly' }} />
            {recurring !== 'none' && recurring !== 'weekly' && choices.length > 1 && <div className="repeat-by" role="radiogroup" aria-label="By which calendar" style={choices.length < 3 ? { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' } : undefined}>
              {choices.map((c) => <button key={c} type="button" role="radio" aria-checked={calendarType === c} className={c} onClick={() => setCalendarType(c)}><b className={settings[`${c}Settings`].language}>{readsOn(shown, c, settings)}</b><small>{{ gregorian: 'Gregorian', hijri: 'Islamic', panchang: 'Hindu' }[c]}</small></button>)}
            </div>}
            {next && <p className="form-hint">Next: <Written date={next} parts={{ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }} beside />{calendarType !== 'gregorian' && recurring !== 'weekly' && `, worked out for ${settings.userLocation.name}`}</p>}
            {to !== HERE && byMoon({ recurring, calendarType }) && <p className="form-hint sync-hint"><Icon name="sync" size={17} /><span>Google Calendar only repeats by the English calendar, so it gets the next {AHEAD} dates, kept up to date by this app.</span></p>}
          </section>}

          <Toggle checked={holiday} onChange={setHoliday} label="Holiday" description="Shows the date in red" />
          {beside && note}
          {two && looks}
            </Half>
          </Part>

          {!two && looks}
          {!two && !beside && note}


          <button type="submit" className="save-button">{editEvent ? 'Save changes' : 'Save event'}</button>
          {editEvent && <button type="button" onClick={handleDelete} className="reset">Delete this event</button>}
        </form>
      </div>

      {/* Image Cropper Modal */}
      <ImageCropperModal
        isOpen={showImageCropper}
        imageSource={tempImageData}
        onComplete={handleCroppedImage}
        onCancel={() => {
          setShowImageCropper(false);
          setTempImageData('');
        }}
        aspectRatio={1} // Square aspect for event icons
      />
      {asking && editEvent && <Ask onClose={() => setAsking(null)} title={asking === 'save' ? 'Change which ones?' : 'Delete this event?'} text={asking === 'delete' ? 'It goes from Google Calendar too.' : undefined}
        options={[...(split ? [{ label: 'Only this one', pick: () => done('one') }] : []), { label: split ? 'Every one' : 'Delete', bad: asking === 'delete', pick: () => done('all') }]} />}
    </div>
  );
}
