import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import type { CalendarEvent, CalendarType } from '../../types';
import { useEvents } from '../../context/EventsContext';
import { useSettings } from '../../context/SettingsContext';
import { toISODateString } from '../../utils/monthView';
import { ImageCropperModal } from '../ImageCropper';
import { Toggle } from '../ui';

interface EventModalProps {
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
  return props.isOpen ? <EventForm key={props.editEvent?.id ?? 'new'} {...props} /> : null;
}

function EventForm({ onClose, selectedDate, editEvent }: EventModalProps) {
  const { settings } = useSettings();
  const { addEvent, updateEvent, deleteEvent } = useEvents();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(editEvent?.title ?? '');
  const [date, setDate] = useState(editEvent?.date ?? toISODateString(selectedDate ?? new Date()));
  const [holiday, setHoliday] = useState(editEvent?.holiday ?? false);
  const [emoji, setEmoji] = useState(editEvent?.emoji);
  const [imageUrl, setImageUrl] = useState(editEvent?.imageUrl);
  const [color, setColor] = useState(editEvent?.color || '#dcae58');
  const [recurring, setRecurring] = useState<CalendarEvent['recurring']>(editEvent?.recurring ?? 'none');
  const [calendarType, setCalendarType] = useState<CalendarType>(editEvent?.calendarType ?? settings.primaryCalendar);
  const [description, setDescription] = useState(editEvent?.description ?? '');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showImageCropper, setShowImageCropper] = useState(false);
  const [tempImageData, setTempImageData] = useState<string>('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !date) return;

    const eventData = {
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
      updateEvent(editEvent.id, eventData);
    } else {
      addEvent(eventData);
    }

    onClose();
  };

  const handleDelete = () => {
    if (editEvent && window.confirm('Delete this event?')) {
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


  return (
    <div className="fixed inset-0 bg-black/60 z-[90] flex items-center justify-center p-4">
      <div className="event-form bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] p-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            {editEvent ? 'Edit Event' : 'Add Event'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[var(--bg-elevated)] rounded-full transition-colors"
            aria-label="Close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <label className="block">
            <span className="block text-sm font-medium text-[var(--text-secondary)] mb-1">{editEvent && editEvent.recurring !== 'none' ? 'First date' : 'Date'}</span>
            <input type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} required />
          </label>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
              Event Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2 border border-[var(--border-accent)] rounded-lg bg-[var(--bg-elevated)] text-[var(--text-primary)]"
              placeholder="Enter event title"
              required
            />
          </div>

          <Toggle checked={holiday} onChange={setHoliday} label="Holiday" description="Shows the date in red" />

          {/* Emoji & Image */}
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
              Icon (Emoji or Image)
            </label>
            <div className="flex gap-2 items-center">
              {/* Current icon preview */}
              <div className="w-12 h-12 border-2 border-dashed border-[var(--border-accent)] rounded-lg flex items-center justify-center bg-[var(--bg-elevated)]">
                {emoji && <span className="text-2xl">{emoji}</span>}
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt="Event icon"
                    className="w-10 h-10 object-cover rounded"
                  />
                )}
                {!emoji && !imageUrl && (
                  <span className="text-[var(--text-muted)] text-xs">No icon</span>
                )}
              </div>

              {/* Emoji button */}
              <button
                type="button"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="px-3 py-2 border border-[var(--border-accent)] rounded-lg hover:bg-[var(--bg-elevated)] text-sm"
              >
                Pick Emoji
              </button>

              {/* Image upload */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-2 border border-[var(--border-accent)] rounded-lg hover:bg-[var(--bg-elevated)] text-sm"
              >
                Upload Image
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              {/* Edit image */}
              {imageUrl && (
                <button
                  type="button"
                  onClick={handleEditImage}
                  className="px-3 py-2 border border-[var(--border-accent)] text-[var(--gold-primary)] rounded-lg hover:bg-[var(--bg-elevated)] text-sm"
                >
                  Edit
                </button>
              )}

              {/* Clear icon */}
              {(emoji || imageUrl) && (
                <button
                  type="button"
                  onClick={() => {
                    setEmoji(undefined);
                    setImageUrl(undefined);
                  }}
                  className="text-red-500 text-sm hover:underline"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Emoji Picker */}
            {showEmojiPicker && (
              <div className="mt-2 p-2 border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-surface)] shadow-lg max-h-48 overflow-y-auto">
                <div className="grid grid-cols-10 gap-1">
                  {EMOJI_LIST.map((e) => (
                    <button
                      key={e}
                      type="button"
                      onClick={() => handleEmojiSelect(e)}
                      className="text-xl p-1 hover:bg-[var(--bg-elevated)] rounded transition-colors"
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Color */}
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
              Event Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-10 h-10 rounded cursor-pointer"
              />
              <div
                className="flex-1 p-2 rounded text-sm"
                style={{ borderLeft: `4px solid ${color}`, background: 'var(--bg-elevated)' }}
              >
                Preview: {title || 'Event Title'}
              </div>
            </div>
          </div>

          {/* Recurring */}
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
              Repeat
            </label>
            <select
              value={recurring}
              onChange={(e) => setRecurring(e.target.value as CalendarEvent['recurring'])}
              className="w-full p-2 border border-[var(--border-accent)] rounded-lg bg-[var(--bg-elevated)] text-[var(--text-primary)]"
            >
              <option value="none">Does not repeat</option>
              <option value="weekly">Every week</option>
              <option value="monthly">Every month</option>
              <option value="yearly">Every year</option>
            </select>
          </div>

          {/* Calendar Type */}
          {recurring !== 'none' && <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
              Repeats by
            </label>
            <select
              value={calendarType}
              onChange={(e) => setCalendarType(e.target.value as CalendarType)}
              className="w-full p-2 border border-[var(--border-accent)] rounded-lg bg-[var(--bg-elevated)] text-[var(--text-primary)]"
            >
              <option value="gregorian">Gregorian</option>
              <option value="hijri">Hijri (Islamic)</option>
              <option value="panchang">Panchang (Hindu)</option>
            </select>
          </div>}

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
              Description (Optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 border border-[var(--border-accent)] rounded-lg bg-[var(--bg-elevated)] text-[var(--text-primary)]"
              rows={3}
              placeholder="Add notes or details..."
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-2">
            {editEvent && (
              <button
                type="button"
                onClick={handleDelete}
                className="px-4 py-2 text-red-400 border border-red-400/40 rounded-lg hover:bg-red-500/10 transition-colors"
              >
                Delete
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-[var(--border-accent)] rounded-lg hover:bg-[var(--bg-elevated)] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-[var(--gold-primary)] text-[var(--bg-deep)] font-semibold rounded-lg hover:bg-[var(--gold-light)] transition-colors"
            >
              {editEvent ? 'Update' : 'Add Event'}
            </button>
          </div>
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
    </div>
  );
}
