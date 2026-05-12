'use client';

import { Search, Plus, Edit2, Trash2, Lock, Unlock } from 'lucide-react';
import { useState } from 'react';

const accounts = [
  { id: 'ACC001', user: 'John Doe', type: 'Forex', balance: '$12,450', leverage: '1:500', status: 'Active', equity: '$12,450', margin: '$24.90' },
  { id: 'ACC002', user: 'Jane Smith', type: 'Stock', balance: '$8,900', leverage: '1:100', status: 'Active', equity: '$8,900', margin: '$89.00' },
  { id: 'ACC003', user: 'Mike Wilson', type: 'Crypto', balance: '$15,200', leverage: '1:2', status: 'Active', equity: '$15,200', margin: '$7,600.00' },
  { id: 'ACC004', user: 'Sarah Johnson', type: 'Forex', balance: '$3,500', leverage: '1:500', status: 'Frozen', equity: '$3,500', margin: '$7.00' },
  { id: 'ACC005', user: 'Tom Brown', type: 'Indices', balance: '$9,800', leverage: '1:200', status: 'Active', equity: '$9,800', margin: '$49.00' },
  { id: 'ACC006', user: 'Emily Davis', type: 'Forex', balance: '$14,300', leverage: '1:500', status: 'Active', equity: '$14,300', margin: '$28.60' },
];

export default function AdminAccounts() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAccounts = accounts.filter(
    (account) =>
      account.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      account.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-900/30 text-green-400';
      case 'Frozen': return 'bg-red-900/30 text-red-400';
      case 'Closed': return 'bg-gray-900/30 text-gray-400';
      default:       return 'bg-gray-900/30 text-gray-400';
    }
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      Forex:   'bg-blue-900/20 text-blue-400',
      Stock:   'bg-green-900/20 text-green-400',
      Crypto:  'bg-purple-900/20 text-purple-400',
      Indices: 'bg-yellow-900/20 text-yellow-400',
    };
    return colors[type] || 'bg-gray-900/20 text-gray-400';
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Trading Accounts</h1>
          <p className="text-slate-400 text-sm">Manage user trading accounts</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition w-fit shrink-0">
          <Plus size={16} />
          New Account
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Search by user or account ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
        />
      </div>

      {/* Table card */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px]">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-800/50">
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Account ID</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">User</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Type</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Balance</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Equity</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Leverage</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Margin</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Status</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAccounts.map((account) => (
                <tr key={account.id} className="border-b border-slate-800 last:border-0 hover:bg-slate-800/50 transition">
                  <td className="px-4 sm:px-6 py-4 text-white text-sm font-mono whitespace-nowrap">{account.id}</td>
                  <td className="px-4 sm:px-6 py-4 text-white text-sm whitespace-nowrap">{account.user}</td>
                  <td className="px-4 sm:px-6 py-4">
                    <span className={`px-2.5 py-1 rounded text-xs font-semibold whitespace-nowrap ${getTypeColor(account.type)}`}>
                      {account.type}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-white text-sm font-semibold whitespace-nowrap">{account.balance}</td>
                  <td className="px-4 sm:px-6 py-4 text-white text-sm whitespace-nowrap">{account.equity}</td>
                  <td className="px-4 sm:px-6 py-4 text-slate-400 text-sm whitespace-nowrap">{account.leverage}</td>
                  <td className="px-4 sm:px-6 py-4 text-slate-400 text-sm whitespace-nowrap">{account.margin}</td>
                  <td className="px-4 sm:px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusColor(account.status)}`}>
                      {account.status}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 hover:bg-slate-700 rounded transition text-slate-400 hover:text-white" title="Edit">
                        <Edit2 size={15} />
                      </button>
                      <button className="p-2 hover:bg-slate-700 rounded transition text-slate-400 hover:text-yellow-400" title="Lock/Unlock">
                        {account.status === 'Active'
                          ? <Lock size={15} />
                          : <Unlock size={15} />}
                      </button>
                      <button className="p-2 hover:bg-red-950/30 rounded transition text-slate-400 hover:text-red-400" title="Delete">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-4 border-t border-slate-800">
          <p className="text-slate-400 text-sm order-2 sm:order-1">
            Showing {filteredAccounts.length} of {accounts.length} accounts
          </p>
          <div className="flex gap-1.5 order-1 sm:order-2">
            <button className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded hover:bg-slate-700 transition text-sm">Previous</button>
            <button className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-sm">1</button>
            <button className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded hover:bg-slate-700 transition text-sm">Next</button>
          </div>
        </div>
      </div>

    </div>
  );
}