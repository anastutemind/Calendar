import { DayData, CalendarEvent } from '../../types';
import { DayEventsContent } from './DayEventsContent';

interface CollapsibleSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  selectedDay: DayData | null;
  onAddEvent: () => void;
  onEditEvent: (event: CalendarEvent) => void;
  onOpenSettings: () => void;
}

export function CollapsibleSidebar({
  isOpen,
  onToggle,
  selectedDay,
  onAddEvent,
  onEditEvent,
  onOpenSettings,
}: CollapsibleSidebarProps) {
  return (
    <div
      className={`
        hidden lg:flex flex-col sidebar transition-all duration-300 ease-in-out h-fit order-first
        ${isOpen ? 'w-80' : 'w-14'}
      `}
    >
      {/* Toggle Button */}
      <div className="sidebar-header flex items-center justify-between">
        {isOpen && (
          <h3 className="sidebar-title">Day Details</h3>
        )}
        <button
          onClick={onToggle}
          className={`btn-icon ${isOpen ? '' : 'mx-auto'}`}
          aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          <svg
            className={`w-5 h-5 transition-transform duration-300 ${isOpen ? '' : 'rotate-180'}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="flex-1 overflow-hidden">
          {/* Content Area */}
          <div className="p-4 overflow-y-auto max-h-[calc(100vh-280px)]">
            <DayEventsContent
              day={selectedDay}
              onAddEvent={onAddEvent}
              onEditEvent={onEditEvent}
            />
          </div>

          {/* Settings Button */}
          <div className="p-4 border-t border-[var(--border-subtle)]">
            <button
              onClick={onOpenSettings}
              className="btn-secondary w-full"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Open Settings
            </button>
          </div>
        </div>
      )}

      {/* Collapsed State Icons */}
      {!isOpen && (
        <div className="flex flex-col items-center py-4 gap-4">
          <button
            onClick={onToggle}
            className="btn-icon"
            title="Day Details"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>
          <button
            onClick={onOpenSettings}
            className="btn-icon"
            title="Settings"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
