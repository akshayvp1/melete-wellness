'use client';

import { useState } from 'react';
import { Plus, Clock, Trash2 } from 'lucide-react';

interface Slot {
  id: number;
  startTime: string;
  endTime: string;
  status: 'available';
}

export default function SlotBooking() {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [startTime, setStartTime] = useState<string>('');
  const [endTime, setEndTime] = useState<string>('');

  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const addSlot = (): void => {
    if (startTime && endTime) {
      if (startTime >= endTime) {
        alert('End time must be after start time');
        return;
      }
      
      const newSlot: Slot = {
        id: Date.now(),
        startTime,
        endTime,
        status: 'available'
      };
      
      setSlots([...slots, newSlot]);
      setStartTime('');
      setEndTime('');
      setShowForm(false);
    } else {
      alert('Please enter both start and end times');
    }
  };

  const deleteSlot = (id: number): void => {
    setSlots(slots.filter(slot => slot.id !== id));
  };

  const formatTime = (time: string): string => {
    const [hours, minutes] = time.split(':');
    const h = parseInt(hours);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayHour = h % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Slot Booking</h1>
              <p className="text-gray-600 mt-1">{today}</p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 bg-[#015F4A] text-white px-4 py-2 rounded-lg hover:bg-[#014539] transition-colors"
            >
              <Plus size={20} />
              Add Slot
            </button>
          </div>

          {showForm && (
            <div className="bg-[#015F4A] bg-opacity-10 rounded-lg p-6 mb-6 border-2 border-[#015F4A] border-opacity-30">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">New Time Slot</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Time
                  </label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Time
                  </label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={addSlot}
                  className="bg-[#015F4A] text-white px-6 py-2 rounded-lg hover:bg-[#014539] transition-colors"
                >
                  Save Slot
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Available Slots ({slots.length})
            </h2>
            {slots.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Clock size={48} className="mx-auto mb-3 opacity-50" />
                <p>No slots added yet. Click "Add Slot" to create one.</p>
              </div>
            ) : (
              slots.map((slot) => (
                <div
                  key={slot.id}
                  className="flex items-center justify-between bg-white p-4 rounded-lg border-2 border-[#015F4A] hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-[#015F4A] p-2 rounded-lg">
                      <Clock size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">
                        {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                      </p>
                      <p className="text-sm text-[#015F4A] font-medium">Available</p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteSlot(slot.id)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}