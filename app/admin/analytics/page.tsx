'use client';

import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Calendar, Filter } from 'lucide-react';

const monthlyData = [
  { month: 'Jan', deposits: 45000, withdrawals: 28000, trades: 35000 },
  { month: 'Feb', deposits: 52000, withdrawals: 31000, trades: 42000 },
  { month: 'Mar', deposits: 48000, withdrawals: 29000, trades: 38000 },
  { month: 'Apr', deposits: 61000, withdrawals: 35000, trades: 50000 },
  { month: 'May', deposits: 72000, withdrawals: 40000, trades: 58000 },
  { month: 'Jun', deposits: 85000, withdrawals: 45000, trades: 68000 },
];

const accountTypeData = [
  { name: 'Forex', value: 45, users: 5421 },
  { name: 'Stocks', value: 30, users: 3612 },
  { name: 'Crypto', value: 15, users: 1806 },
  { name: 'Commodities', value: 10, users: 1204 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

const conversionMetrics = [
  { metric: 'Signup to Email Verified', percentage: 92, total: 11450 },
  { metric: 'Email Verified to Account Created', percentage: 85, total: 9733 },
  { metric: 'Account Created to First Deposit', percentage: 68, total: 6618 },
  { metric: 'First Deposit to Active Trader', percentage: 54, total: 3574 },
];

export default function Analytics() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Analytics</h1>
          <p className="text-slate-400">Comprehensive platform analytics and insights</p>
        </div>
        <div className="flex gap-3 mt-4 md:mt-0">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 text-sm transition">
            <Calendar size={18} />
            Date Range
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 text-sm transition">
            <Filter size={18} />
            Filters
          </button>
        </div>
      </div>

      {/* Monthly Activity */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-lg p-6">
        <h2 className="text-lg font-bold text-white mb-6">Monthly Activity Overview</h2>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={monthlyData}>
            <defs>
              <linearGradient id="colorDeposits" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorTrades" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
            <Legend />
            <Area type="monotone" dataKey="deposits" stroke="#3b82f6" fillOpacity={1} fill="url(#colorDeposits)" />
            <Area type="monotone" dataKey="trades" stroke="#10b981" fillOpacity={1} fill="url(#colorTrades)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Account Distribution & Revenue Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Account Type Distribution */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-lg p-6">
          <h2 className="text-lg font-bold text-white mb-6">Account Type Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={accountTypeData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}%`} outerRadius={100} fill="#8884d8" dataKey="value">
                {COLORS.map((color, index) => (
                  <Cell key={`cell-${index}`} fill={color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-3">
            {accountTypeData.map((item, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-slate-800/30 rounded">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                  <span className="text-slate-300 text-sm">{item.name}</span>
                </div>
                <span className="text-white font-semibold text-sm">{item.users.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-lg p-6">
          <h2 className="text-lg font-bold text-white mb-6">User Conversion Funnel</h2>
          <div className="space-y-4">
            {conversionMetrics.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <p className="text-slate-300 text-sm">{item.metric}</p>
                  <p className="text-white font-semibold text-sm">{item.percentage}%</p>
                </div>
                <div className="h-8 bg-slate-800 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 to-blue-500 rounded-lg flex items-center justify-end pr-3 transition-all"
                    style={{ width: `${item.percentage}%` }}
                  >
                    <span className="text-white text-xs font-semibold">{item.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-lg p-4">
          <p className="text-slate-400 text-xs font-medium mb-2">Avg. Transaction Value</p>
          <p className="text-2xl font-bold text-white">$2,450</p>
          <p className="text-green-400 text-xs font-semibold mt-2 flex items-center gap-1">
            <TrendingUp size={12} /> +12% from last month
          </p>
        </div>
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-lg p-4">
          <p className="text-slate-400 text-xs font-medium mb-2">Avg. Account Balance</p>
          <p className="text-2xl font-bold text-white">$15,320</p>
          <p className="text-green-400 text-xs font-semibold mt-2 flex items-center gap-1">
            <TrendingUp size={12} /> +8% from last month
          </p>
        </div>
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-lg p-4">
          <p className="text-slate-400 text-xs font-medium mb-2">Daily Active Users</p>
          <p className="text-2xl font-bold text-white">3,421</p>
          <p className="text-yellow-400 text-xs font-semibold mt-2 flex items-center gap-1">
            <TrendingUp size={12} /> +2% from yesterday
          </p>
        </div>
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-lg p-4">
          <p className="text-slate-400 text-xs font-medium mb-2">User Retention Rate</p>
          <p className="text-2xl font-bold text-white">87%</p>
          <p className="text-green-400 text-xs font-semibold mt-2 flex items-center gap-1">
            <TrendingUp size={12} /> +3% from last month
          </p>
        </div>
      </div>
    </div>
  );
}
