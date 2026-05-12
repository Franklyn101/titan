'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowDownCircle, ArrowUpCircle, Users, Clock,
  TrendingDown, TrendingUp, UserCheck, UserX,
  BarChart3, ChevronDown, Wallet,
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

// ── Mock chart data ──────────────────────────────────────────────────────────
const monthlyData = [
  { month: 'Jan', deposits: 4200, withdrawals: 1800, trades: 3100 },
  { month: 'Feb', deposits: 3800, withdrawals: 2200, trades: 2800 },
  { month: 'Mar', deposits: 5100, withdrawals: 1500, trades: 4200 },
  { month: 'Apr', deposits: 4700, withdrawals: 2800, trades: 3900 },
  { month: 'May', deposits: 6200, withdrawals: 3100, trades: 5100 },
  { month: 'Jun', deposits: 5800, withdrawals: 2400, trades: 4600 },
  { month: 'Jul', deposits: 7100, withdrawals: 3500, trades: 5800 },
  { month: 'Aug', deposits: 6500, withdrawals: 2900, trades: 5200 },
  { month: 'Sep', deposits: 8200, withdrawals: 4100, trades: 6700 },
  { month: 'Oct', deposits: 7600, withdrawals: 3800, trades: 6100 },
  { month: 'Nov', deposits: 9100, withdrawals: 4500, trades: 7400 },
  { month: 'Dec', deposits: 12400, withdrawals: 5200, trades: 9800 },
];

const weeklyData = [
  { month: 'Mon', deposits: 1200, withdrawals: 400, trades: 900 },
  { month: 'Tue', deposits: 1800, withdrawals: 600, trades: 1400 },
  { month: 'Wed', deposits: 1500, withdrawals: 800, trades: 1200 },
  { month: 'Thu', deposits: 2100, withdrawals: 500, trades: 1700 },
  { month: 'Fri', deposits: 2400, withdrawals: 900, trades: 2000 },
  { month: 'Sat', deposits: 1900, withdrawals: 700, trades: 1500 },
  { month: 'Sun', deposits: 1300, withdrawals: 300, trades: 1000 },
];

// ── Recent transactions ──────────────────────────────────────────────────────
const recentTransactions = [
  { id: '#TXN001', user: 'John Doe', type: 'Deposit', amount: '$5,000', status: 'Completed', date: '2026-05-11' },
  { id: '#TXN002', user: 'Jane Smith', type: 'Withdrawal', amount: '$2,500', status: 'Pending', date: '2026-05-11' },
  { id: '#TXN003', user: 'Mike Wilson', type: 'Deposit', amount: '$10,000', status: 'Pending', date: '2026-05-10' },
  { id: '#TXN004', user: 'Sarah Johnson', type: 'Trade Profit', amount: '+$3,200', status: 'Completed', date: '2026-05-10' },
  { id: '#TXN005', user: 'Tom Brown', type: 'Withdrawal', amount: '$1,500', status: 'Processing', date: '2026-05-09' },
];

// ── Recent users ─────────────────────────────────────────────────────────────
const recentUsers = [
  { name: 'John Doe', email: 'john@example.com', country: 'USA', status: 'Active', joined: '2026-05-11' },
  { name: 'Jane Smith', email: 'jane@example.com', country: 'UK', status: 'Active', joined: '2026-05-10' },
  { name: 'Mike Wilson', email: 'mike@example.com', country: 'Canada', status: 'Pending', joined: '2026-05-09' },
  { name: 'Sarah Johnson', email: 'sarah@example.com', country: 'Australia', status: 'Active', joined: '2026-05-08' },
];

// ── Stat card ────────────────────────────────────────────────────────────────
function StatCard({
  label, value, sub, subColor, icon: Icon, iconBg,
}: {
  label: string;
  value: string;
  sub: string;
  subColor: string;
  icon: React.ElementType;
  iconBg: string;
}) {
  return (
    <div className="bg-white rounded-xl p-5 flex items-center gap-4 shadow-sm border border-gray-100">
      <div className={`w-14 h-14 ${iconBg} rounded-xl flex items-center justify-center shrink-0`}>
        <Icon size={26} className="text-white" />
      </div>
      <div>
        <p className="text-gray-500 text-sm font-medium">{label}</p>
        <p className="text-gray-900 text-2xl font-bold leading-tight">{value}</p>
        <p className={`text-xs font-medium mt-0.5 ${subColor}`}>{sub}</p>
      </div>
    </div>
  );
}

// ── Live clock ───────────────────────────────────────────────────────────────
function LiveClock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = () => {
      const now = new Date();
      setTime(
        now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) +
        ' • ' +
        now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
    };
    fmt();
    const id = setInterval(fmt, 1000);
    return () => clearInterval(id);
  }, []);
  return <span>{time}</span>;
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [chartRange, setChartRange] = useState<'week' | 'month'>('month');
  const chartData = chartRange === 'month' ? monthlyData : weeklyData;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'Pending':   return 'bg-yellow-100 text-yellow-700';
      case 'Processing': return 'bg-blue-100 text-blue-700';
      case 'Failed':    return 'bg-red-100 text-red-700';
      case 'Active':    return 'bg-green-100 text-green-700';
      default:          return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-6">

      {/* ── Page header ── */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
            <span className="text-2xl">🎯</span> Dashboard
          </h1>
          <p className="text-slate-400 text-sm mt-1 flex items-center gap-1.5">
            <Users size={13} /> Welcome back, Admin Test!
          </p>
          <p className="text-slate-500 text-xs mt-0.5 flex items-center gap-1.5">
            <Clock size={12} /> <LiveClock />
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Link
            href="/admin/deposits"
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-semibold transition shadow"
          >
            <ArrowDownCircle size={16} /> Deposits
          </Link>
          <Link
            href="/admin/withdrawals"
            className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-semibold transition shadow"
          >
            <ArrowUpCircle size={16} /> Withdrawals
          </Link>
          <Link
            href="/admin/users"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition shadow"
          >
            <Users size={16} /> Users
          </Link>
        </div>
      </div>

      {/* ── Stat cards row 1: Financial ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Deposits"
          value="$12,400"
          sub="↑ All time"
          subColor="text-green-600"
          icon={Wallet}
          iconBg="bg-green-500"
        />
        <StatCard
          label="Pending Deposits"
          value="$0.00"
          sub="⏳ Awaiting approval"
          subColor="text-orange-500"
          icon={Clock}
          iconBg="bg-orange-400"
        />
        <StatCard
          label="Total Withdrawals"
          value="$0.00"
          sub="↓ All time"
          subColor="text-red-500"
          icon={TrendingDown}
          iconBg="bg-red-500"
        />
        <StatCard
          label="Pending Withdrawals"
          value="$0.00"
          sub="⏸ Processing"
          subColor="text-blue-500"
          icon={Clock}
          iconBg="bg-blue-500"
        />
      </div>

      {/* ── Stat cards row 2: Users ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Users"
          value="9"
          sub="+ Registered"
          subColor="text-slate-500"
          icon={Users}
          iconBg="bg-slate-700"
        />
        <StatCard
          label="Active Users"
          value="9"
          sub="● Online"
          subColor="text-green-600"
          icon={UserCheck}
          iconBg="bg-green-500"
        />
        <StatCard
          label="Blocked Users"
          value="0"
          sub="🚫 Suspended"
          subColor="text-red-500"
          icon={UserX}
          iconBg="bg-red-500"
        />
        <StatCard
          label="Investment Plans"
          value="16"
          sub="💰 Available"
          subColor="text-orange-500"
          icon={TrendingUp}
          iconBg="bg-orange-400"
        />
      </div>

      {/* ── System Statistics chart ── */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h2 className="text-gray-900 text-lg font-bold flex items-center gap-2">
              <BarChart3 size={20} className="text-blue-500" />
              System Statistics
            </h2>
            <p className="text-gray-500 text-sm">Financial overview and transaction analytics</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setChartRange('week')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                chartRange === 'week'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              This Week
            </button>
            <button
              onClick={() => setChartRange('month')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                chartRange === 'month'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              This Month
            </button>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorDeposits" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorWithdrawals" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorTrades" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip
              formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f1f5f9' }}
            />
            <Legend wrapperStyle={{ fontSize: '13px' }} />
            <Area type="monotone" dataKey="deposits" name="Deposits" stroke="#22c55e" fill="url(#colorDeposits)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="withdrawals" name="Withdrawals" stroke="#ef4444" fill="url(#colorWithdrawals)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="trades" name="Trades" stroke="#3b82f6" fill="url(#colorTrades)" strokeWidth={2} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* ── Bottom two columns ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Recent Transactions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-900 font-bold text-base">Recent Transactions</h2>
            <Link href="/admin/transactions" className="text-blue-600 text-sm hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="min-w-0">
                  <p className="text-gray-800 text-sm font-medium truncate">{tx.user}</p>
                  <p className="text-gray-400 text-xs">{tx.id} · {tx.type} · {tx.date}</p>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <p className="text-gray-900 text-sm font-bold">{tx.amount}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStatusColor(tx.status)}`}>
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-900 font-bold text-base">Recent Users</h2>
            <Link href="/admin/users" className="text-blue-600 text-sm hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {recentUsers.map((user) => (
              <div key={user.email} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-sm">{user.name.charAt(0)}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-gray-800 text-sm font-medium truncate">{user.name}</p>
                    <p className="text-gray-400 text-xs truncate">{user.email} · {user.country}</p>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStatusColor(user.status)}`}>
                    {user.status}
                  </span>
                  <p className="text-gray-400 text-xs mt-0.5">{user.joined}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}