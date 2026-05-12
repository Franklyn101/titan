'use client';

import { Bell, Menu, User, Search, LogOut } from 'lucide-react';
import { useState } from 'react';

interface AdminHeaderProps {
  onMenuClick: () => void;
}

export function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    sessionStorage.removeItem('adminToken');
    window.location.href = '/admin/login';
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-slate-900 border-b border-slate-800 px-6 md:px-8">
      <div className="h-full flex items-center justify-between">
        {/* Left - Menu Toggle */}
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition"
        >
          <Menu size={24} />
        </button>

        {/* Center - Search */}
        <div className="flex-1 mx-6 md:mx-8">
          <div className="hidden md:flex items-center gap-2 bg-slate-800/50 rounded-lg px-4 py-2 w-full max-w-md">
            <Search size={18} className="text-slate-500" />
            <input
              type="text"
              placeholder="Search users, transactions..."
              className="bg-transparent text-white placeholder-slate-500 outline-none text-sm flex-1"
            />
          </div>
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Notifications */}
          <button className="relative p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </button>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2 p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
                <User size={16} className="text-white" />
              </div>
              <span className="text-sm font-medium hidden sm:inline">Admin User</span>
            </button>

            {/* Profile Dropdown */}
            {showProfile && (
              <div className="absolute right-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-lg shadow-xl py-2 z-50">
                <div className="px-4 py-2 border-b border-slate-700">
                  <p className="text-sm font-semibold text-white">Administrator</p>
                  <p className="text-xs text-slate-400">admin@titanpartners.com</p>
                </div>
                <button className="w-full px-4 py-2 text-left text-slate-300 hover:text-white hover:bg-slate-700 transition text-sm flex items-center gap-2">
                  <User size={16} />
                  Profile Settings
                </button>
                <button className="w-full px-4 py-2 text-left text-slate-300 hover:text-white hover:bg-slate-700 transition text-sm flex items-center gap-2">
                  <Bell size={16} />
                  Notifications
                </button>
                <hr className="border-slate-700 my-2" />
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left text-red-400 hover:bg-red-950/30 transition text-sm flex items-center gap-2"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
