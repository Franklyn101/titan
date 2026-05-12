'use client';

import { Search, Download } from 'lucide-react';
import { useState } from 'react';

const transactions = [
  { id: '1001', user: 'John Doe', type: 'Deposit', method: 'Bank Transfer', amount: '$5,000', date: '2024-05-10', time: '14:32', status: 'Completed', fee: '$0' },
  { id: '1002', user: 'Jane Smith', type: 'Withdrawal', method: 'Bank Account', amount: '$2,500', date: '2024-05-10', time: '13:15', status: 'Completed', fee: '$25' },
  { id: '1003', user: 'Mike Wilson', type: 'Deposit', method: 'Credit Card', amount: '$10,000', date: '2024-05-10', time: '12:45', status: 'Pending', fee: '$150' },
  { id: '1004', user: 'Sarah Johnson', type: 'Trade Profit', method: 'Internal', amount: '+$3,200', date: '2024-05-10', time: '11:20', status: 'Completed', fee: '$0' },
  { id: '1005', user: 'Tom Brown', type: 'Withdrawal', method: 'Crypto Wallet', amount: '$1,500', date: '2024-05-10', time: '10:05', status: 'Processing', fee: '$50' },
  { id: '1006', user: 'Emily Davis', type: 'Deposit', method: 'Wire Transfer', amount: '$8,000', date: '2024-05-09', time: '16:30', status: 'Completed', fee: '$0' },
  { id: '1007', user: 'Chris Martin', type: 'Refund', method: 'Original Method', amount: '$1,200', date: '2024-05-09', time: '15:45', status: 'Completed', fee: '$0' },
  { id: '1008', user: 'Lisa Anderson', type: 'Deposit', method: 'PayPal', amount: '$3,500', date: '2024-05-09', time: '14:20', status: 'Completed', fee: '$105' },
];

export default function AdminTransactions() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.id.includes(searchTerm);
    const matchesType =
      filterType === 'all' || tx.status.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':  return 'bg-green-900/30 text-green-400';
      case 'Pending':    return 'bg-yellow-900/30 text-yellow-400';
      case 'Processing': return 'bg-blue-900/30 text-blue-400';
      case 'Failed':     return 'bg-red-900/30 text-red-400';
      default:           return 'bg-gray-900/30 text-gray-400';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Deposit':     return 'text-green-400';
      case 'Withdrawal':  return 'text-red-400';
      case 'Trade Profit': return 'text-blue-400';
      case 'Refund':      return 'text-purple-400';
      default:            return 'text-slate-400';
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Transactions</h1>
        <p className="text-slate-400 text-sm">Monitor all platform transactions</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by user or transaction ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="w-full sm:w-40 px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 transition"
        >
          <option value="all">All Status</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="failed">Failed</option>
        </select>
        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition shrink-0">
          <Download size={16} />
          <span>Export</span>
        </button>
      </div>

      {/* Table card */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-800/50">
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">ID</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">User</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Type</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Method</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Amount</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Fee</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Date & Time</th>
                <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-400 whitespace-nowrap">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="border-b border-slate-800 last:border-0 hover:bg-slate-800/50 transition">
                  <td className="px-4 sm:px-6 py-4 text-white text-sm font-mono whitespace-nowrap">{tx.id}</td>
                  <td className="px-4 sm:px-6 py-4 text-white text-sm whitespace-nowrap">{tx.user}</td>
                  <td className={`px-4 sm:px-6 py-4 text-sm font-semibold whitespace-nowrap ${getTypeColor(tx.type)}`}>{tx.type}</td>
                  <td className="px-4 sm:px-6 py-4 text-slate-400 text-sm whitespace-nowrap">{tx.method}</td>
                  <td className="px-4 sm:px-6 py-4 text-white text-sm font-semibold whitespace-nowrap">{tx.amount}</td>
                  <td className="px-4 sm:px-6 py-4 text-slate-400 text-sm whitespace-nowrap">{tx.fee}</td>
                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-300">{tx.date}</div>
                    <div className="text-xs text-slate-500">{tx.time}</div>
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusColor(tx.status)}`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-4 border-t border-slate-800">
          <p className="text-slate-400 text-sm order-2 sm:order-1">
            Showing {filteredTransactions.length} of {transactions.length} transactions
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