
'use client';

import { useState } from 'react';
import { 
  User, 
  Wallet, 
  Clock, 
  Building2, 
  Lock, 
  FileText, 
  LogOut,
  Mail,
  Phone,
  Edit2,
  Save,
  X
} from 'lucide-react';

interface ProfileData {
  name: string;
  email: string;
  phone: string;
  specialization: string;
  experience: string;
}

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<string>('account');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  
  const [profileData, setProfileData] = useState<ProfileData>({
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@example.com',
    phone: '+1 (555) 123-4567',
    specialization: 'Clinical Psychologist',
    experience: '8 years'
  });

  const [tempProfileData, setTempProfileData] = useState<ProfileData>(profileData);

  const handleSaveProfile = (): void => {
    setProfileData(tempProfileData);
    setIsEditing(false);
  };

  const handleCancelEdit = (): void => {
    setTempProfileData(profileData);
    setIsEditing(false);
  };

  const handleLogout = (): void => {
    console.log('Logging out...');
  };

  const tabs = [
    { id: 'account', label: 'My Account', icon: User },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'slots', label: 'Slots', icon: Clock },
    { id: 'bank', label: 'Bank Account', icon: Building2 },
    { id: 'password', label: 'Change Password', icon: Lock },
    { id: 'notes', label: 'Notes', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#015F4A] rounded-full flex items-center justify-center">
                <User size={32} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{profileData.name}</h1>
                <p className="text-[#015F4A] font-medium">{profileData.specialization}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-6 overflow-x-auto">
          <div className="flex border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'text-[#015F4A] border-b-2 border-[#015F4A]'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <tab.icon size={20} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          {activeTab === 'account' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800">My Account</h2>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 bg-[#015F4A] text-white px-4 py-2 rounded-lg hover:bg-[#014539] transition-colors"
                  >
                    <Edit2 size={18} />
                    Edit
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveProfile}
                      className="flex items-center gap-2 bg-[#015F4A] text-white px-4 py-2 rounded-lg hover:bg-[#014539] transition-colors"
                    >
                      <Save size={18} />
                      Save
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="flex items-center gap-2 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                    >
                      <X size={18} />
                      Cancel
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={isEditing ? tempProfileData.name : profileData.name}
                    onChange={(e) => setTempProfileData({ ...tempProfileData, name: e.target.value })}
                    disabled={!isEditing}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      value={isEditing ? tempProfileData.email : profileData.email}
                      onChange={(e) => setTempProfileData({ ...tempProfileData, email: e.target.value })}
                      disabled={!isEditing}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent disabled:bg-gray-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <div className="relative">
                    <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      value={isEditing ? tempProfileData.phone : profileData.phone}
                      onChange={(e) => setTempProfileData({ ...tempProfileData, phone: e.target.value })}
                      disabled={!isEditing}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent disabled:bg-gray-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Specialization</label>
                  <input
                    type="text"
                    value={isEditing ? tempProfileData.specialization : profileData.specialization}
                    onChange={(e) => setTempProfileData({ ...tempProfileData, specialization: e.target.value })}
                    disabled={!isEditing}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
                  <input
                    type="text"
                    value={isEditing ? tempProfileData.experience : profileData.experience}
                    onChange={(e) => setTempProfileData({ ...tempProfileData, experience: e.target.value })}
                    disabled={!isEditing}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent disabled:bg-gray-50"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'wallet' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Wallet</h2>
              
              <div className="bg-[#015F4A] rounded-xl p-6 text-white">
                <p className="text-sm opacity-90 mb-1">Available Balance</p>
                <h3 className="text-3xl font-bold mb-4">$2,450.00</h3>
                <div className="flex gap-3">
                  <button className="bg-white text-[#015F4A] px-5 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                    Withdraw
                  </button>
                  <button className="bg-white bg-opacity-20 text-white px-5 py-2 rounded-lg font-medium hover:bg-opacity-30 transition-colors">
                    History
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Recent Transactions</h3>
                <div className="space-y-3">
                  {[
                    { date: 'Oct 08, 2025', amount: '+$150.00', type: 'Session Payment' },
                    { date: 'Oct 07, 2025', amount: '+$200.00', type: 'Session Payment' },
                    { date: 'Oct 05, 2025', amount: '-$50.00', type: 'Withdrawal' }
                  ].map((transaction, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-800">{transaction.type}</p>
                        <p className="text-sm text-gray-500">{transaction.date}</p>
                      </div>
                      <p className={`font-semibold ${transaction.amount.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                        {transaction.amount}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'slots' && (
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">My Slots</h2>
              <p className="text-gray-600 mb-4">Manage your available time slots for consultations</p>
              <button className="bg-[#015F4A] text-white px-6 py-2 rounded-lg hover:bg-[#014539] transition-colors font-medium">
                Manage Slots
              </button>
            </div>
          )}

          {activeTab === 'bank' && (
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Bank Account</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Account Holder Name</label>
                  <input
                    type="text"
                    placeholder="Enter name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
                  <input
                    type="text"
                    placeholder="Enter account number"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bank Name</label>
                  <input
                    type="text"
                    placeholder="Enter bank name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">IFSC Code</label>
                  <input
                    type="text"
                    placeholder="Enter IFSC code"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent"
                  />
                </div>
              </div>
              <button className="mt-4 bg-[#015F4A] text-white px-6 py-2 rounded-lg hover:bg-[#014539] transition-colors font-medium">
                Save Details
              </button>
            </div>
          )}

          {activeTab === 'password' && (
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Change Password</h2>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                  <input
                    type="password"
                    placeholder="Enter current password"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                  <input
                    type="password"
                    placeholder="Enter new password"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent"
                  />
                </div>
                <button className="bg-[#015F4A] text-white px-6 py-2 rounded-lg hover:bg-[#014539] transition-colors font-medium">
                  Update Password
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notes' && (
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Notes</h2>
              <textarea
                placeholder="Write your notes here..."
                rows={8}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#015F4A] focus:border-transparent resize-none"
              />
              <button className="mt-4 bg-[#015F4A] text-white px-6 py-2 rounded-lg hover:bg-[#014539] transition-colors font-medium">
                Save Notes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}