import { useState, useEffect, useRef, FormEvent, ChangeEvent } from 'react';
import { CalendarEvent, CalendarType } from '../../types';
import { useEvents } from '../../context/EventsContext';
import { toISODateString } from '../../utils/dateUtils';
import { ImageCropperModal } from '../ImageCropper';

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

export function EventModal({ isOpen, onClose, selectedDate, editEvent }: EventModalProps) {
  const { addEvent, updateEvent, deleteEvent } = useEvents();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState('');
  const [emoji, setEmoji] = useState<string | undefined>();
  const [imageUrl, setImageUrl] = useState<string | undefined>();
  const [color, setColor] = useState('#e0e7ff');
  const [recurring, setRecurring] = useState<CalendarEvent['recurring']>('none');
  const [calendarType, setCalendarType] = useState<CalendarType>('gregorian');
  const [description, setDescription] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showImageCropper, setShowImageCropper] = useState(false);
  const [tempImageData, setTempImageData] = useState<string>('');

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      if (editEvent) {
        setTitle(editEvent.title);
        setEmoji(editEvent.emoji);
        setImageUrl(editEvent.imageUrl);
        setColor(editEvent.color || '#e0e7ff');
        setRecurring(editEvent.recurring);
        setCalendarType(editEvent.calendarType);
        setDescription(editEvent.description || '');
      } else {
        setTitle('');
        setEmoji(undefined);
        setImageUrl(undefined);
        setColor('#e0e7ff');
        setRecurring('none');
        setCalendarType('gregorian');
        setDescription('');
      }
      setShowEmojiPicker(false);
    }
  }, [isOpen, editEvent]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !selectedDate) return;

    const eventData = {
      title: title.trim(),
      date: toISODateString(selectedDate),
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-800">
            {editEvent ? 'Edit Event' : 'Add Event'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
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
          {/* Date Display */}
          <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
            Date: {selectedDate?.toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Event Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter event title"
              required
            />
          </div>

          {/* Emoji & Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Icon (Emoji or Image)
            </label>
            <div className="flex gap-2 items-center">
              {/* Current icon preview */}
              <div className="w-12 h-12 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                {emoji && <span className="text-2xl">{emoji}</span>}
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt="Event icon"
                    className="w-10 h-10 object-cover rounded"
                  />
                )}
                {!emoji && !imageUrl && (
                  <span className="text-gray-400 text-xs">No icon</span>
                )}
              </div>

              {/* Emoji button */}
              <button
                type="button"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
              >
                Pick Emoji
              </button>

              {/* Image upload */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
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
                  className="px-3 py-2 border border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 text-sm"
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
              <div className="mt-2 p-2 border border-gray-200 rounded-lg bg-white shadow-lg max-h-48 overflow-y-auto">
                <div className="grid grid-cols-10 gap-1">
                  {EMOJI_LIST.map((e) => (
                    <button
                      key={e}
                      type="button"
                      onClick={() => handleEmojiSelect(e)}
                      className="text-xl p-1 hover:bg-gray-100 rounded transition-colors"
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
            <label className="block text-sm font-medium text-gray-700 mb-1">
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
                style={{ backgroundColor: color }}
              >
                Preview: {title || 'Event Title'}
              </div>
            </div>
          </div>

          {/* Recurring */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Repeat
            </label>
            <select
              value={recurring}
              onChange={(e) => setRecurring(e.target.value as CalendarEvent['recurring'])}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="none">Does not repeat</option>
              <option value="weekly">Every week</option>
              <option value="monthly">Every month</option>
              <option value="yearly">Every year (e.g., Birthday)</option>
            </select>
          </div>

          {/* Calendar Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Calendar Type
            </label>
            <select
              value={calendarType}
              onChange={(e) => setCalendarType(e.target.value as CalendarType)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="gregorian">Gregorian</option>
              <option value="hijri">Hijri (Islamic)</option>
              <option value="panchang">Panchang (Hindu)</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description (Optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                className="px-4 py-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
              >
                Delete
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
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
