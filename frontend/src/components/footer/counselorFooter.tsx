'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Calendar, FileText, User, Bell, TrendingUp, CheckCircle, X, Clock, AlertCircle, CheckCircle as CheckIcon, DollarSign } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface FooterLayoutProps {
  children: React.ReactNode;
  counselorName?: string;
  motivationalQuote?: string;
}

interface Notification {
  id: number;
  type: 'booking' | 'payment' | 'reminder' | 'system';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export default function FooterLayout({ 
  children, 
  counselorName = "Dr. Sarah Johnson",
  motivationalQuote = "Ready to make a difference today!"
}: FooterLayoutProps) {
  const pathname = usePathname();
  const [isOnDuty, setIsOnDuty] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'booking',
      title: 'New Booking Request',
      message: 'John Doe has requested a video consultation for Oct 15, 2025 at 10:00 AM',
      time: '5 min ago',
      read: false,
    },
    {
      id: 2,
      type: 'payment',
      title: 'Payment Received',
      message: 'You received $150.00 for the session with Sarah Smith',
      time: '1 hour ago',
      read: false,
    },
    {
      id: 3,
      type: 'reminder',
      title: 'Upcoming Session',
      message: 'You have a session with Mike Johnson in 30 minutes',
      time: '2 hours ago',
      read: false,
    },
    {
      id: 4,
      type: 'booking',
      title: 'Booking Confirmed',
      message: 'Emily Davis confirmed the appointment for Oct 17, 2025',
      time: '3 hours ago',
      read: true,
    },
    {
      id: 5,
      type: 'system',
      title: 'Profile Updated',
      message: 'Your profile information has been successfully updated',
      time: '1 day ago',
      read: true,
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const quickStats = [
    { label: 'This Week', value: '28 Sessions', icon: Calendar },
    { label: 'This Month', value: '124 Sessions', icon: TrendingUp },
    { label: 'Success Rate', value: '96%', icon: CheckCircle },
  ];

  const navItems: NavItem[] = [
    {
      id: 'home',
      label: 'Home',
      href: '/counselor/home',
      icon: <Home className="w-6 h-6" />,
    },
    {
      id: 'slot',
      label: 'Slot',
      href: '/counselor/slot',
      icon: <Calendar className="w-6 h-6" />,
    },
    {
      id: 'booking',
      label: 'Booking',
      href: '/counselor/booking',
      icon: <FileText className="w-6 h-6" />,
    },
    {
      id: 'profile',
      label: 'Profile',
      href: '/counselor/profile',
      icon: <User className="w-6 h-6" />,
    },
  ];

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
        return <DollarSign size={20} className="text-green-600" />;
      case 'reminder':
        return <Clock size={20} className="text-orange-600" />;
      case 'system':
        return <AlertCircle size={20} className="text-blue-600" />;
      default:
        return <Bell size={20} className="text-gray-600" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 pt-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#015F4A] to-[#018f6e] flex items-center justify-center text-white font-bold text-xl shadow-md">
                {counselorName.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{counselorName}</h1>
                <p className="text-xs text-[#015F4A] font-medium">{motivationalQuote}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Quick Stats */}
              <div className="hidden lg:flex items-center space-x-4 mr-4">
                {quickStats.map((stat, idx) => (
                  <div key={idx} className="flex items-center space-x-2 px-3 py-2 bg-gray-50 rounded-lg">
                    <stat.icon className="w-4 h-4 text-[#015F4A]" />
                    <div>
                      <p className="text-xs text-gray-600">{stat.label}</p>
                      <p className="text-sm font-bold text-gray-900">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* On Duty Toggle - Line Slider Style */}
              <div className="flex items-center gap-3">
                <span className={`text-xs font-bold transition-colors ${!isOnDuty ? 'text-red-600' : 'text-gray-400'}`}>
                  OFF DUTY
                </span>
                <button
                  onClick={() => setIsOnDuty(!isOnDuty)}
                  className="relative w-14 h-7 flex items-center focus:outline-none"
                >
                  {/* Line */}
                  <div className="absolute w-full h-1 bg-gray-800 rounded-full"></div>
                  {/* Circle Knob */}
                  <div
                    className={`relative w-7 h-7 bg-gray-900 rounded-full shadow-md transition-transform duration-300 ease-in-out ${
                      isOnDuty ? 'translate-x-7' : 'translate-x-0'
                    }`}
                  ></div>
                </button>
                <span className={`text-xs font-bold transition-colors ${isOnDuty ? 'text-[#015F4A]' : 'text-gray-400'}`}>
                  ON DUTY
                </span>
              </div>

              {/* Notification */}
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="relative p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Bell className="w-5 h-5 text-gray-700" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content with top padding to account for fixed header */}
      <main className="flex-1 pt-24 pb-20 bg-gray-50">
        {children}
      </main>
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-around items-center px-2 py-3">
            {navItems.map((item: NavItem) => {
              const isActive: boolean = pathname === item.href;
              
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all duration-300 hover:-translate-y-1 ${
                    isActive ? 'text-[#015F4A]' : 'text-gray-500'
                  }`}
                >
                  <div className={`transition-transform duration-300 ${isActive ? 'scale-110' : ''}`}>
                    {item.icon}
                  </div>
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Notification Sidebar */}
      <>
        {/* Overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div
          className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
            isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Header */}
          <div className="bg-white border-b border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">Notifications</h2>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="overflow-y-auto h-[calc(100%-64px)]">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400 p-8">
                <Bell size={48} className="mb-3 opacity-50" />
                <p>No notifications</p>
              </div>
            ) : (
              <div>
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                      !notification.read ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {getNotificationIcon(notification.type)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-medium text-gray-900 text-sm">
                            {notification.title}
                          </h3>
                          {!notification.read && (
                            <span className="w-2 h-2 bg-[#015F4A] rounded-full mt-1"></span>
                          )}
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-1">
                          {notification.message}
                        </p>
                        
                        <span className="text-xs text-gray-500">{notification.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </>
    </div>
  );
}