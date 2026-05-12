'use client';

import { Save, Bell, Shield, Database, Mail, Lock } from 'lucide-react';
import { useState } from 'react';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    platformName: 'Titan Partners',
    minDeposit: '100',
    maxLeverage: '1:500',
    withdrawalFee: '25',
    emailNotifications: true,
    twoFactorAuth: true,
    maintenanceMode: false,
    maintenanceMessage: 'Platform is under maintenance. Please try again later.',
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (field: string, value: string | boolean) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    setTimeout(() => {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 500);
  };

  return (
    <div className="space-y-6 max-w-4xl">

      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">System Settings</h1>
        <p className="text-slate-400 text-sm">Configure platform settings and preferences</p>
      </div>

      {/* Success Message */}
      {saved && (
        <div className="p-4 bg-green-900/30 border border-green-900 rounded-lg flex items-center gap-3">
          <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center shrink-0">
            <span className="text-white text-xs">✓</span>
          </div>
          <p className="text-green-400 text-sm">Settings saved successfully!</p>
        </div>
      )}

      {/* General Settings */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Database className="w-5 h-5 text-blue-400 shrink-0" />
          <h2 className="text-lg font-bold text-white">General Settings</h2>
        </div>
        <div className="space-y-6">
          <div>
            <label className="block text-white font-semibold mb-2 text-sm">Platform Name</label>
            <input
              type="text"
              value={settings.platformName}
              onChange={(e) => handleChange('platformName', e.target.value)}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">Minimum Deposit ($)</label>
              <input
                type="number"
                value={settings.minDeposit}
                onChange={(e) => handleChange('minDeposit', e.target.value)}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition"
              />
            </div>
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">Max Leverage</label>
              <input
                type="text"
                value={settings.maxLeverage}
                onChange={(e) => handleChange('maxLeverage', e.target.value)}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition"
              />
            </div>
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">Withdrawal Fee ($)</label>
              <input
                type="number"
                value={settings.withdrawalFee}
                onChange={(e) => handleChange('withdrawalFee', e.target.value)}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-5 h-5 text-green-400 shrink-0" />
          <h2 className="text-lg font-bold text-white">Security</h2>
        </div>
        <div className="space-y-4">
          <label className="flex items-start gap-4 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.twoFactorAuth}
              onChange={(e) => handleChange('twoFactorAuth', e.target.checked)}
              className="mt-0.5 w-5 h-5 rounded border-slate-700 accent-blue-600 shrink-0"
            />
            <div>
              <p className="text-white font-semibold text-sm">Two-Factor Authentication</p>
              <p className="text-slate-400 text-sm">Require 2FA for all admin accounts</p>
            </div>
          </label>

          <label className="flex items-start gap-4 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.maintenanceMode}
              onChange={(e) => handleChange('maintenanceMode', e.target.checked)}
              className="mt-0.5 w-5 h-5 rounded border-slate-700 accent-blue-600 shrink-0"
            />
            <div>
              <p className="text-white font-semibold text-sm">Maintenance Mode</p>
              <p className="text-slate-400 text-sm">Enable maintenance mode to restrict access</p>
            </div>
          </label>

          {settings.maintenanceMode && (
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">Maintenance Message</label>
              <textarea
                value={settings.maintenanceMessage}
                onChange={(e) => handleChange('maintenanceMessage', e.target.value)}
                rows={3}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition resize-none"
              />
            </div>
          )}
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-5 h-5 text-yellow-400 shrink-0" />
          <h2 className="text-lg font-bold text-white">Notifications</h2>
        </div>
        <label className="flex items-start gap-4 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.emailNotifications}
            onChange={(e) => handleChange('emailNotifications', e.target.checked)}
            className="mt-0.5 w-5 h-5 rounded border-slate-700 accent-blue-600 shrink-0"
          />
          <div>
            <p className="text-white font-semibold text-sm">Email Notifications</p>
            <p className="text-slate-400 text-sm">Receive email alerts for important events</p>
          </div>
        </label>
      </div>

      {/* Database Settings */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Lock className="w-5 h-5 text-purple-400 shrink-0" />
          <h2 className="text-lg font-bold text-white">Database</h2>
        </div>
        <div className="space-y-4">
          <div className="p-4 bg-slate-800 rounded-lg">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-2">
              <p className="text-white font-semibold text-sm">Database Backup</p>
              <button className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition w-fit">
                Backup Now
              </button>
            </div>
            <p className="text-slate-400 text-sm">Last backup: 2 hours ago</p>
          </div>
          <div className="p-4 bg-slate-800 rounded-lg">
            <p className="text-white font-semibold text-sm mb-2">Cleanup Logs</p>
            <button className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-700 text-white text-sm rounded transition">
              Clear Logs
            </button>
            <p className="text-slate-400 text-sm mt-2">Archive logs older than 90 days</p>
          </div>
        </div>
      </div>

      {/* Email Configuration */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Mail className="w-5 h-5 text-red-400 shrink-0" />
          <h2 className="text-lg font-bold text-white">Email Configuration</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-white font-semibold mb-2 text-sm">SMTP Server</label>
            <input
              type="text"
              placeholder="smtp.gmail.com"
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">Email Address</label>
              <input
                type="email"
                placeholder="admin@example.com"
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition"
              />
            </div>
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end gap-3 pb-2">
        <button className="px-5 py-2 border border-slate-700 text-white text-sm rounded-lg hover:bg-slate-800 transition">
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition"
        >
          <Save size={16} />
          Save Changes
        </button>
      </div>

    </div>
  );
}