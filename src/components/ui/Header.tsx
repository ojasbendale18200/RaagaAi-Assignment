import { useState, useRef, useEffect } from 'react';
import { useNotificationStore } from '../../features/notifications/notificationStore';

/**
 * Header — top bar with search, notification bell, and user profile.
 */
export function Header() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } =
    useNotificationStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatTime = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const typeIcons: Record<string, string> = {
    info: 'ℹ️',
    success: '✅',
    warning: '⚠️',
    error: '🚨',
  };

  return (
    <header className="h-16 bg-white border-b border-surface-200/60 flex items-center justify-between px-8 sticky top-0 z-30">
      {/* Search */}
      <div className="flex items-center gap-3 flex-1 max-w-lg">
        <div className="relative w-full">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-700/40">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search patients, reports, records..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-surface-50 border border-surface-200/60 text-sm text-surface-800 placeholder:text-surface-700/40 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-300 transition-all duration-200"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* Notification Bell */}
        <div className="relative" ref={dropdownRef}>
          <button
            id="notification-bell"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl hover:bg-surface-50 transition-colors cursor-pointer"
          >
            <span className="text-xl">🔔</span>
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-danger-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-12 w-96 bg-white rounded-2xl shadow-2xl border border-surface-200/60 overflow-hidden animate-fade-in z-50">
              <div className="p-4 border-b border-surface-200/60 flex items-center justify-between">
                <h3 className="font-bold text-surface-900">Notifications</h3>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-xs font-semibold text-primary-600 hover:text-primary-700 cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="p-6 text-center text-surface-700/50 text-sm">
                    No notifications
                  </p>
                ) : (
                  notifications.map((n) => (
                    <button
                      key={n.id}
                      onClick={() => markAsRead(n.id)}
                      className={`w-full text-left p-4 border-b border-surface-200/30 hover:bg-surface-50 transition-colors cursor-pointer ${
                        !n.read ? 'bg-primary-50/50' : ''
                      }`}
                    >
                      <div className="flex gap-3">
                        <span className="text-lg flex-shrink-0">
                          {typeIcons[n.type] || '📌'}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-surface-900 truncate">
                            {n.title}
                          </p>
                          <p className="text-xs text-surface-700 mt-0.5 line-clamp-2">
                            {n.message}
                          </p>
                          <p className="text-[10px] text-surface-700/50 mt-1">
                            {formatTime(n.timestamp)}
                          </p>
                        </div>
                        {!n.read && (
                          <span className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0 mt-1.5" />
                        )}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-surface-200">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-sm font-bold shadow-md">
            DA
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-surface-900">Dr. Admin</p>
            <p className="text-xs text-surface-700/50">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
