'use client';

import { useState } from 'react';
import { Bell, X, Calendar, Clock, User, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface Notification {
  id: number;
  type: 'booking' | 'payment' | 'reminder' | 'system';
  title: string;
  message: string;
  time: string;
  read: boolean;
  priority: 'high' | 'medium' | 'low';
}

interface NotificationSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NotificationSidebar({ isOpen, onClose }: NotificationSidebarProps) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'booking',
      title: 'New Booking Request',
      message: 'John Doe has requested a video consultation for Oct 15, 2025 at 10:00 AM',
      time: '5 min ago',
      read: false,
      priority: 'high'
    },
    {
      id: 2,
      type: 'payment',
      title: 'Payment Received',
      message: 'You received $150.00 for the session with Sarah Smith',
      time: '1 hour ago',
      read: false,
      priority: 'medium'
    },
    {
      id: 3,
      type: 'reminder',
      title: 'Upcoming Session',
      message: 'You have a session with Mike Johnson in 30 minutes',
      time: '2 hours ago',
      read: true,
      priority: 'high'
    },
    {
      id: 4,
      type: 'booking',
      title: 'Booking Confirmed',
      message: 'Emily Davis confirmed the appointment for Oct 17, 2025',
      time: '3 hours ago',
      read: true,
      priority: 'low'
    },
    {
      id: 5,
      type: 'system',
      title: 'Profile Updated',
      message: 'Your profile information has been successfully updated',
      time: '1 day ago',
      read: true,
      priority: 'low'
    }
  ]);

  const markAsRead = (id: number): void => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = (): void => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const deleteNotification = (id: number): void => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'booking':
        return <Calendar size={20} className="text-[#015F4A]" />;
      case 'payment':
        return <CheckCircle size={20} className="text-green-600" />;
      case 'reminder':
        return <Clock size={20} className="text-orange-600" />;
      case 'system':
        return <AlertCircle size={20} className="text-blue-600" />;
      default:
        return <Bell size={20} className="text-gray-600" />;
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-[#015F4A] text-white p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Bell size={24} />
              <h2 className="text-xl font-bold">Notifications</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm opacity-90">
              {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
            </span>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-lg hover:bg-opacity-30 transition-colors"
              >
                Mark all as read
              </button>
            )}
          </div>
        </div>

        {/* Notifications List */}
        <div className="overflow-y-auto h-[calc(100%-120px)]">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <Bell size={64} className="mb-4 opacity-50" />
              <p className="text-lg">No notifications</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${
                    !notification.read ? 'bg-[#015F4A] bg-opacity-5' : ''
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {getNotificationIcon(notification.type)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className={`font-semibold text-gray-800 ${!notification.read ? 'text-[#015F4A]' : ''}`}>
                          {notification.title}
                        </h3>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(notification.id);
                          }}
                          className="text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                        {notification.message}
                      </p>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">{notification.time}</span>
                        {!notification.read && (
                          <span className="w-2 h-2 bg-[#015F4A] rounded-full"></span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-50 border-t border-gray-200">
          <button className="w-full bg-[#015F4A] text-white py-2 rounded-lg hover:bg-[#014539] transition-colors font-medium">
            View All Notifications
          </button>
        </div>
      </div>
    </>
  );
}

// Example usage component to show how to integrate with your navbar
export function ExampleUsage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [notificationCount] = useState(3);

  return (
    <div>
      {/* Example Navbar with Notification Icon */}
      <nav className="bg-white shadow-sm p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800">Mental Health Portal</h1>
          
          {/* Notification Button */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Bell size={24} className="text-gray-700" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {notificationCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Notification Sidebar */}
      <NotificationSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Your page content */}
      <div className="p-8">
        <h2 className="text-2xl font-bold">Your Page Content</h2>
        <p className="text-gray-600 mt-2">Click the bell icon to see notifications</p>
      </div>
    </div>
  );
}