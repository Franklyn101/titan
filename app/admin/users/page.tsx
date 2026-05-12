'use client';

import { Search, Eye, Edit, Trash2, Download } from 'lucide-react';
import { useState } from 'react';

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', country: 'USA', status: 'Active', accountType: 'Forex', balance: '$45,230', joinDate: '2024-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', country: 'UK', status: 'Active', accountType: 'Stocks', balance: '$32,100', joinDate: '2024-02-20' },
  { id: 3, name: 'Mike Wilson', email: 'mike@example.com', country: 'Canada', status: 'Pending', accountType: 'Crypto', balance: '$0', joinDate: '2024-03-10' },
  { id: 4, name: 'Sarah Johnson', email: 'sarah@example.com', country: 'Australia', status: 'Active', accountType: 'Forex', balance: '$78,450', joinDate: '2024-01-25' },
  { id: 5, name: 'Alex Brown', email: 'alex@example.com', country: 'Germany', status: 'Suspended', accountType: 'Stocks', balance: '$12,300', joinDate: '2024-02-15' },
  { id: 6, name: 'Emma Davis', email: 'emma@example.com', country: 'France', status: 'Active', accountType: 'Crypto', balance: '$95,600', joinDate: '2024-03-01' },
];

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredUsers = users.filter(user => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':   return 'bg-green-900/20 text-green-400 border border-green-900/50';
      case 'Pending':  return 'bg-yellow-900/20 text-yellow-400 border border-yellow-900/50';
      case 'Suspended': return 'bg-red-900/20 text-red-400 border border-red-900/50';
      default:         return 'bg-slate-700 text-slate-300';
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Users Management</h1>
        <p className="text-slate-400 text-sm">Manage and monitor all platform users</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search — grows to fill available space */}
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Filter — fixed width so it doesn't stretch */}
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="w-full sm:w-40 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 transition"
        >
          <option value="all">All Status</option>
          <option value="Active">Active</option>
          <option value="Pending">Pending</option>
          <option value="Suspended">Suspended</option>
        </select>

        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm font-medium transition shrink-0">
          <Download size={16} />
          Export
        </button>
      </div>

      {/* Table card */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-lg overflow-hidden">

        {/* Horizontal scroll wrapper — table scrolls, card does not overflow */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-800/50">
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-300 whitespace-nowrap">User</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-300 whitespace-nowrap">Country</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-300 whitespace-nowrap">Account Type</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-300 whitespace-nowrap">Balance</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-300 whitespace-nowrap">Status</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-300 whitespace-nowrap">Join Date</th>
                <th className="px-4 sm:px-6 py-4 text-center text-xs font-semibold text-slate-300 whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-slate-700 last:border-0 hover:bg-slate-800/30 transition">
                  <td className="px-4 sm:px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 shrink-0 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">{user.name.charAt(0)}</span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-white font-medium text-sm truncate">{user.name}</p>
                        <p className="text-slate-400 text-xs truncate">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-slate-300 text-sm whitespace-nowrap">{user.country}</td>
                  <td className="px-4 sm:px-6 py-4">
                    <span className="px-2.5 py-1 bg-blue-900/20 text-blue-400 text-xs font-semibold rounded whitespace-nowrap">
                      {user.accountType}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-white font-semibold text-sm whitespace-nowrap">{user.balance}</td>
                  <td className="px-4 sm:px-6 py-4">
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded whitespace-nowrap ${getStatusColor(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-slate-400 text-sm whitespace-nowrap">{user.joinDate}</td>
                  <td className="px-4 sm:px-6 py-4">
                    <div className="flex items-center justify-center gap-1">
                      <button className="p-2 hover:bg-slate-700 rounded transition text-slate-400 hover:text-blue-400" title="View">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 hover:bg-slate-700 rounded transition text-slate-400 hover:text-yellow-400" title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 hover:bg-slate-700 rounded transition text-slate-400 hover:text-red-400" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-4 border-t border-slate-700 bg-slate-800/30">
          <p className="text-slate-400 text-sm order-2 sm:order-1">
            Showing {filteredUsers.length} of {users.length} users
          </p>
          <div className="flex gap-1.5 order-1 sm:order-2">
            <button className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded text-white text-sm transition">Previous</button>
            <button className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded text-white text-sm transition">1</button>
            <button className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded text-white text-sm transition">2</button>
            <button className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded text-white text-sm transition">Next</button>
          </div>
        </div>

      </div>
    </div>
  );
}