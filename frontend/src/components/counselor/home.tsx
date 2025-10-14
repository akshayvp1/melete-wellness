'use client';

import React, { useState } from 'react';
import { Bell, Clock, Calendar, DollarSign, Users, Video, TrendingUp, CheckCircle, Phone, MessageSquare } from 'lucide-react';

interface Session {
  id: string;
  clientName: string;
  date: string;
  time: string;
  duration: string;
  amount: number;
  type: string;
  status: string;
}

interface UpcomingSession {
  id: string;
  clientName: string;
  date: string;
  time: string;
  type: string;
  status: string;
}

const CounselorDashboard: React.FC = () => {
  const [isOnDuty, setIsOnDuty] = useState(true);
  const [notifications] = useState(5);

  const counselorName = "Dr. Sarah Johnson";
  const motivationalQuote = "Ready to make a difference today!";

  const todayStats = {
    totalSessions: 12,
    totalHours: 9.5,
    totalAmount: 2400,
    completedSessions: 8,
    pendingSessions: 4,
    avgRating: 4.8,
  };

  const recentHistory: Session[] = [
    {
      id: '1',
      clientName: 'John Doe',
      date: 'Oct 08, 2025',
      time: '09:00 AM',
      duration: '45 min',
      amount: 150,
      type: 'Video',
      status: 'Completed',
    },
    {
      id: '2',
      clientName: 'Jane Smith',
      date: 'Oct 08, 2025',
      time: '11:00 AM',
      duration: '60 min',
      amount: 200,
      type: 'In-Person',
      status: 'Completed',
    },
    {
      id: '3',
      clientName: 'Mike Wilson',
      date: 'Oct 08, 2025',
      time: '02:00 PM',
      duration: '45 min',
      amount: 150,
      type: 'Video',
      status: 'Completed',
    },
  ];

  const upcomingSessions: UpcomingSession[] = [
    {
      id: '1',
      clientName: 'Emily Brown',
      date: 'Oct 08, 2025',
      time: '04:00 PM',
      type: 'Video',
      status: 'Confirmed',
    },
    {
      id: '2',
      clientName: 'Robert Taylor',
      date: 'Oct 08, 2025',
      time: '05:30 PM',
      type: 'Phone',
      status: 'Confirmed',
    },
    {
      id: '3',
      clientName: 'Lisa Anderson',
      date: 'Oct 08, 2025',
      time: '07:00 PM',
      type: 'Video',
      status: 'Pending',
    },
  ];

  const quickStats = [
    { label: 'This Week', value: '28 Sessions', icon: Calendar },
    { label: 'This Month', value: '124 Sessions', icon: TrendingUp },
    { label: 'Success Rate', value: '96%', icon: CheckCircle },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-5">
        {/* Today's Snapshot - Compact */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-gray-900">Today's Performance</h2>
            <span className="text-xs text-gray-600">Wednesday, October 08, 2025</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-[#015F4A]">
              <div className="flex items-center justify-between mb-1">
                <Users className="w-5 h-5 text-[#015F4A]" />
                <span className="text-2xl font-bold text-gray-900">{todayStats.totalSessions}</span>
              </div>
              <p className="text-xs text-gray-600 font-medium">Total Sessions</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-[#015F4A]">
              <div className="flex items-center justify-between mb-1">
                <CheckCircle className="w-5 h-5 text-[#015F4A]" />
                <span className="text-2xl font-bold text-gray-900">{todayStats.completedSessions}</span>
              </div>
              <p className="text-xs text-gray-600 font-medium">Completed</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-[#015F4A]">
              <div className="flex items-center justify-between mb-1">
                <Clock className="w-5 h-5 text-[#015F4A]" />
                <span className="text-2xl font-bold text-gray-900">{todayStats.totalHours}</span>
              </div>
              <p className="text-xs text-gray-600 font-medium">Total Hours</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-[#015F4A]">
              <div className="flex items-center justify-between mb-1">
                <DollarSign className="w-5 h-5 text-[#015F4A]" />
                <span className="text-2xl font-bold text-gray-900">${todayStats.totalAmount}</span>
              </div>
              <p className="text-xs text-gray-600 font-medium">Revenue</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-[#015F4A]">
              <div className="flex items-center justify-between mb-1">
                <Calendar className="w-5 h-5 text-[#015F4A]" />
                <span className="text-2xl font-bold text-gray-900">{todayStats.pendingSessions}</span>
              </div>
              <p className="text-xs text-gray-600 font-medium">Pending</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-[#015F4A]">
              <div className="flex items-center justify-between mb-1">
                <TrendingUp className="w-5 h-5 text-[#015F4A]" />
                <span className="text-2xl font-bold text-gray-900">{todayStats.avgRating}</span>
              </div>
              <p className="text-xs text-gray-600 font-medium">Avg Rating</p>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Consultation History - 2 columns */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-5 py-3 border-b border-gray-200">
              <h3 className="text-base font-bold text-[#015F4A]">Recent Consultations</h3>
            </div>
            <div className="p-4">
              <div className="overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b-2 border-[#015F4A]">
                      <th className="text-left py-3 px-3 text-xs font-bold text-[#015F4A] uppercase">Client</th>
                      <th className="text-left py-3 px-3 text-xs font-bold text-[#015F4A] uppercase">Date & Time</th>
                      <th className="text-left py-3 px-3 text-xs font-bold text-[#015F4A] uppercase">Duration</th>
                      <th className="text-left py-3 px-3 text-xs font-bold text-[#015F4A] uppercase">Type</th>
                      <th className="text-right py-3 px-3 text-xs font-bold text-[#015F4A] uppercase">Amount</th>
                      <th className="text-center py-3 px-3 text-xs font-bold text-[#015F4A] uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentHistory.map((session, idx) => (
                      <tr key={session.id} className={`border-b border-gray-100 hover:bg-gray-50 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                        <td className="py-3 px-3">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 rounded-full bg-[#015F4A] bg-opacity-10 flex items-center justify-center text-[#015F4A] font-semibold text-xs">
                              {session.clientName.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className="text-sm font-medium text-gray-900">{session.clientName}</span>
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="text-xs text-gray-900">{session.date}</div>
                          <div className="text-xs text-gray-600">{session.time}</div>
                        </td>
                        <td className="py-3 px-3 text-sm text-gray-900">{session.duration}</td>
                        <td className="py-3 px-3">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-[#015F4A] bg-opacity-10 text-[#015F4A]">
                            {session.type === 'Video' ? <Video className="w-3 h-3 mr-1" /> : <Phone className="w-3 h-3 mr-1" />}
                            {session.type}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right text-sm font-semibold text-gray-900">${session.amount}</td>
                        <td className="py-3 px-3 text-center">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            {session.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button className="w-full mt-3 py-2 text-sm text-[#015F4A] font-semibold hover:bg-gray-50 rounded-lg transition-colors border border-gray-200">
                View Complete History
              </button>
            </div>
          </div>

          {/* Upcoming Sessions - 1 column */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-5 py-3 border-b border-gray-200">
              <h3 className="text-base font-bold text-[#015F4A]">Upcoming Sessions</h3>
            </div>
            <div className="p-4 space-y-3">
              {upcomingSessions.map((session) => (
                <div
                  key={session.id}
                  className="border-2 border-[#015F4A] border-opacity-20 rounded-lg p-3 bg-gradient-to-br from-white to-gray-50 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-10 h-10 rounded-full bg-[#015F4A] flex items-center justify-center text-white font-semibold text-sm">
                        {session.clientName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-gray-900">{session.clientName}</h4>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[#015F4A] bg-opacity-10 text-[#015F4A]">
                          {session.type === 'Video' ? <Video className="w-3 h-3 mr-1" /> : <Phone className="w-3 h-3 mr-1" />}
                          {session.type}
                        </span>
                      </div>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${
                      session.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {session.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {session.date}
                    </span>
                    <span className="flex items-center font-semibold text-[#015F4A]">
                      <Clock className="w-3 h-3 mr-1" />
                      {session.time}
                    </span>
                  </div>
                  <button className="w-full py-2 bg-[#015F4A] text-white text-sm font-semibold rounded-lg hover:bg-[#014a3a] transition-colors shadow-sm">
                    Join Session
                  </button>
                </div>
              ))}
              
              <div className="pt-2">
                <button className="w-full py-2 text-sm text-[#015F4A] font-semibold hover:bg-gray-50 rounded-lg transition-colors border border-gray-200">
                  View All Sessions
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Quick Actions */}
        
      </main>
    </div>
  );
};

export default CounselorDashboard;




