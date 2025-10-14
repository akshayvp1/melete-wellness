// 'use client';

// import { useState } from 'react';
// import { Plus, Clock, Trash2 } from 'lucide-react';

// interface Slot {
//   id: number;
//   startTime: string;
//   endTime: string;
//   status: 'available';
// }

// export default function SlotBooking() {
//   const [slots, setSlots] = useState<Slot[]>([]);
//   const [showForm, setShowForm] = useState<boolean>(false);
//   const [startTime, setStartTime] = useState<string>('');
//   const [endTime, setEndTime] = useState<string>('');

//   const today = new Date().toLocaleDateString('en-US', { 
//     weekday: 'long', 
//     year: 'numeric', 
//     month: 'long', 
//     day: 'numeric' 
//   });

//   const addSlot = (): void => {
//     if (startTime && endTime) {
//       if (startTime >= endTime) {
//         alert('End time must be after start time');
//         return;
//       }
      
//       const newSlot: Slot = {
//         id: Date.now(),
//         startTime,
//         endTime,
//         status: 'available'
//       };
      
//       setSlots([...slots, newSlot]);
//       setStartTime('');
//       setEndTime('');
//       setShowForm(false);
//     } else {
//       alert('Please enter both start and end times');
//     }
//   };

//   const deleteSlot = (id: number): void => {
//     setSlots(slots.filter(slot => slot.id !== id));
//   };

//   const formatTime = (time: string): string => {
//     const [hours, minutes] = time.split(':');
//     const h = parseInt(hours);
//     const ampm = h >= 12 ? 'PM' : 'AM';
//     const displayHour = h % 12 || 12;
//     return `${displayHour}:${minutes} ${ampm}`;
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-4xl mx-auto">
//         <div className="bg-white rounded-2xl shadow-xl p-8">
//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-800">Slot Booking</h1>
//               <p className="text-gray-600 mt-1">{today}</p>
//             </div>
//             <button
//               onClick={() => setShowForm(!showForm)}
//               className="flex items-center gap-2 bg-[#015F4A] text-white px-4 py-2 rounded-lg hover:bg-[#014539] transition-colors"
//             >
//               <Plus size={20} />
//               Add Slot
//             </button>
//           </div>

//           {showForm && (
//             <div className="bg-[#015F4A] bg-opacity-10 rounded-lg p-6 mb-6 border-2 border-[#015F4A] border-opacity-30">
//               <h3 className="text-lg font-semibold text-gray-800 mb-4">New Time Slot</h3>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Start Time
//                   </label>
//                   <input
//                     type="time"
//                     value={startTime}
//                     onChange={(e) => setStartTime(e.target.value)}
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     End Time
//                   </label>
//                   <input
//                     type="time"
//                     value={endTime}
//                     onChange={(e) => setEndTime(e.target.value)}
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent"
//                   />
//                 </div>
//               </div>
//               <div className="flex gap-3">
//                 <button
//                   onClick={addSlot}
//                   className="bg-[#015F4A] text-white px-6 py-2 rounded-lg hover:bg-[#014539] transition-colors"
//                 >
//                   Save Slot
//                 </button>
//                 <button
//                   onClick={() => setShowForm(false)}
//                   className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           )}

//           <div className="space-y-3">
//             <h2 className="text-xl font-semibold text-gray-800 mb-4">
//               Available Slots ({slots.length})
//             </h2>
//             {slots.length === 0 ? (
//               <div className="text-center py-12 text-gray-500">
//                 <Clock size={48} className="mx-auto mb-3 opacity-50" />
//                 <p>No slots added yet. Click "Add Slot" to create one.</p>
//               </div>
//             ) : (
//               slots.map((slot) => (
//                 <div
//                   key={slot.id}
//                   className="flex items-center justify-between bg-white p-4 rounded-lg border-2 border-[#015F4A] hover:shadow-md transition-shadow"
//                 >
//                   <div className="flex items-center gap-3">
//                     <div className="bg-[#015F4A] p-2 rounded-lg">
//                       <Clock size={20} className="text-white" />
//                     </div>
//                     <div>
//                       <p className="font-semibold text-gray-800">
//                         {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
//                       </p>
//                       <p className="text-sm text-[#015F4A] font-medium">Available</p>
//                     </div>
//                   </div>
//                   <button
//                     onClick={() => deleteSlot(slot.id)}
//                     className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors"
//                   >
//                     <Trash2 size={20} />
//                   </button>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }





'use client';

import { useState } from 'react';
import { User, Video, Mic, Calendar, Clock, Check, X, AlertCircle } from 'lucide-react';

interface BookingRequest {
  id: number;
  userName: string;
  type: 'video' | 'audio';
  date: string;
  time: string;
  status: 'pending' | 'completed' | 'rejected';
  requestedAt: string;
}

export default function BookingRequests() {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'completed' | 'rejected'>('all');
  
  // Sample data - replace with your actual data fetching logic
  const [requests, setRequests] = useState<BookingRequest[]>([
    {
      id: 1,
      userName: 'John Doe',
      type: 'video',
      date: '2025-10-15',
      time: '10:00 AM - 11:00 AM',
      status: 'pending',
      requestedAt: '2025-10-09'
    },
    {
      id: 2,
      userName: 'Sarah Smith',
      type: 'audio',
      date: '2025-10-16',
      time: '02:00 PM - 03:00 PM',
      status: 'completed',
      requestedAt: '2025-10-08'
    },
    {
      id: 3,
      userName: 'Mike Johnson',
      type: 'video',
      date: '2025-10-14',
      time: '09:00 AM - 10:00 AM',
      status: 'rejected',
      requestedAt: '2025-10-07'
    },
    {
      id: 4,
      userName: 'Emily Davis',
      type: 'audio',
      date: '2025-10-17',
      time: '03:00 PM - 04:00 PM',
      status: 'pending',
      requestedAt: '2025-10-09'
    }
  ]);

  const updateRequestStatus = (id: number, status: 'completed' | 'rejected'): void => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status } : req
    ));
  };

  const filteredRequests = requests.filter(req => {
    if (activeTab === 'all') return true;
    return req.status === activeTab;
  });

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <AlertCircle size={16} />;
      case 'completed':
        return <Check size={16} />;
      case 'rejected':
        return <X size={16} />;
      default:
        return null;
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const counts = {
    all: requests.length,
    pending: requests.filter(r => r.status === 'pending').length,
    completed: requests.filter(r => r.status === 'completed').length,
    rejected: requests.filter(r => r.status === 'rejected').length
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Booking Requests</h1>
            <p className="text-gray-600 mt-1">Manage all your booking requests</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b border-gray-200 overflow-x-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-3 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'all'
                  ? 'text-[#015F4A] border-b-2 border-[#015F4A]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              All Requests ({counts.all})
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-4 py-3 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'pending'
                  ? 'text-[#015F4A] border-b-2 border-[#015F4A]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Pending ({counts.pending})
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`px-4 py-3 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'completed'
                  ? 'text-[#015F4A] border-b-2 border-[#015F4A]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Completed ({counts.completed})
            </button>
            <button
              onClick={() => setActiveTab('rejected')}
              className={`px-4 py-3 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'rejected'
                  ? 'text-[#015F4A] border-b-2 border-[#015F4A]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Rejected ({counts.rejected})
            </button>
          </div>

          {/* Requests List */}
          <div className="space-y-4">
            {filteredRequests.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <AlertCircle size={48} className="mx-auto mb-3 opacity-50" />
                <p>No {activeTab !== 'all' ? activeTab : ''} requests found</p>
              </div>
            ) : (
              filteredRequests.map((request) => (
                <div
                  key={request.id}
                  className="bg-white border-2 border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    {/* Left Section - User Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="bg-[#015F4A] p-2 rounded-full">
                          <User size={20} className="text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800 text-lg">
                            {request.userName}
                          </h3>
                          <p className="text-sm text-gray-500">
                            Requested on {formatDate(request.requestedAt)}
                          </p>
                        </div>
                      </div>

                      {/* Details Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                        <div className="flex items-center gap-2 text-gray-700">
                          {request.type === 'video' ? (
                            <Video size={18} className="text-[#015F4A]" />
                          ) : (
                            <Mic size={18} className="text-[#015F4A]" />
                          )}
                          <span className="text-sm font-medium">
                            {request.type === 'video' ? 'Video Call' : 'Audio Call'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-700">
                          <Calendar size={18} className="text-[#015F4A]" />
                          <span className="text-sm">{formatDate(request.date)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-700">
                          <Clock size={18} className="text-[#015F4A]" />
                          <span className="text-sm">{request.time}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Section - Status & Actions */}
                    <div className="flex flex-col items-start lg:items-end gap-3">
                      <span
                        className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                          request.status
                        )}`}
                      >
                        {getStatusIcon(request.status)}
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>

                      {request.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateRequestStatus(request.id, 'completed')}
                            className="bg-[#015F4A] text-white px-4 py-2 rounded-lg hover:bg-[#014539] transition-colors text-sm font-medium"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => updateRequestStatus(request.id, 'rejected')}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}