'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard, Users, ArrowDownCircle, ArrowUpCircle,
  TrendingUp, Bot, PiggyBank, Receipt, Gamepad2, Copy,
  Mail, ShieldCheck, MessageSquare, Landmark, Radio,
  ClipboardList, UserPlus, UserCog, Settings, LogOut,
  ChevronDown, X, Menu,
} from 'lucide-react';

interface AdminSidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

type MenuItem =
  | { href: string; label: string; icon: React.ElementType; children?: never }
  | { label: string; icon: React.ElementType; href?: never; children: { href: string; label: string }[] };

const menuItems: MenuItem[] = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/users', label: 'Manage Users', icon: Users },
  { href: '/admin/deposits', label: 'Manage Deposits', icon: ArrowDownCircle },
  { href: '/admin/withdrawals', label: 'Manage Withdrawal', icon: ArrowUpCircle },
  { href: '/admin/trades', label: 'Manage Trades', icon: TrendingUp },
  {
    label: 'Bot Trading', icon: Bot,
    children: [
      { href: '/admin/bot-trading/plans', label: 'Bot Plans' },
      { href: '/admin/bot-trading/active', label: 'Active Bots' },
    ],
  },
  {
    label: 'Investment', icon: PiggyBank,
    children: [
      { href: '/admin/investment/plans', label: 'Investment Plans' },
      { href: '/admin/investment/active', label: 'Active Investments' },
    ],
  },
  { href: '/admin/receipt-generator', label: 'Receipt Generator', icon: Receipt },
  {
    label: 'Demo Trading', icon: Gamepad2,
    children: [
      { href: '/admin/demo-trading/accounts', label: 'Demo Accounts' },
      { href: '/admin/demo-trading/trades', label: 'Demo Trades' },
    ],
  },
  {
    label: 'Copytrading', icon: Copy,
    children: [
      { href: '/admin/copytrading/traders', label: 'Traders' },
      { href: '/admin/copytrading/followers', label: 'Followers' },
    ],
  },
  { href: '/admin/email-services', label: 'Email Services', icon: Mail },
  { href: '/admin/kyc', label: 'KYC Application(s)', icon: ShieldCheck },
  {
    label: 'Phrases', icon: MessageSquare,
    children: [
      { href: '/admin/phrases/list', label: 'All Phrases' },
      { href: '/admin/phrases/add', label: 'Add Phrase' },
    ],
  },
  {
    label: 'Loan Applications', icon: Landmark,
    children: [
      { href: '/admin/loans/pending', label: 'Pending' },
      { href: '/admin/loans/approved', label: 'Approved' },
      { href: '/admin/loans/rejected', label: 'Rejected' },
    ],
  },
  {
    label: 'Signal Provider', icon: Radio,
    children: [
      { href: '/admin/signals/providers', label: 'Providers' },
      { href: '/admin/signals/active', label: 'Active Signals' },
    ],
  },
  {
    label: 'Task', icon: ClipboardList,
    children: [
      { href: '/admin/tasks/list', label: 'All Tasks' },
      { href: '/admin/tasks/add', label: 'Add Task' },
    ],
  },
  { href: '/admin/leads', label: 'Leads', icon: UserPlus },
  {
    label: 'Administrator(s)', icon: UserCog,
    children: [
      { href: '/admin/administrators/list', label: 'All Admins' },
      { href: '/admin/administrators/add', label: 'Add Admin' },
    ],
  },
  {
    label: 'Settings', icon: Settings,
    children: [
      { href: '/admin/settings/general', label: 'General' },
      { href: '/admin/settings/security', label: 'Security' },
      { href: '/admin/settings/email', label: 'Email Config' },
    ],
  },
];

function NavItem({ item, onNavigate }: { item: MenuItem; onNavigate: () => void }) {
  const pathname = usePathname();
  const isAnyChildActive = item.children?.some((c) => pathname.startsWith(c.href)) ?? false;
  const [open, setOpen] = useState(isAnyChildActive);

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setOpen((p) => !p)}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors ${
            isAnyChildActive
              ? 'bg-blue-600/15 text-blue-400'
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <span className="flex items-center gap-3">
            <item.icon size={17} className="shrink-0" />
            <span className="font-medium">{item.label}</span>
          </span>
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 shrink-0 ${open ? 'rotate-180' : ''}`}
          />
        </button>
        {open && (
          <div className="ml-8 mt-0.5 space-y-0.5 border-l border-slate-700/60 pl-3">
            {item.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                onClick={onNavigate}
                className={`block py-1.5 px-2 text-xs rounded transition-colors ${
                  pathname === child.href
                    ? 'text-blue-400 font-semibold'
                    : 'text-slate-500 hover:text-slate-200'
                }`}
              >
                {child.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  const isActive = pathname === item.href;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
        isActive
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <item.icon size={17} className="shrink-0" />
      <span className="font-medium">{item.label}</span>
    </Link>
  );
}

export function AdminSidebar({ isOpen, setIsOpen }: AdminSidebarProps) {
  const handleLogout = () => {
    sessionStorage.removeItem('adminToken');
    window.location.href = '/admin/login';
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={[
          'fixed left-0 top-0 h-screen z-50 flex flex-col',
          'w-64 bg-slate-900 border-r border-slate-800',
          'transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
        ].join(' ')}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 h-16 border-b border-slate-800 shrink-0">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center shadow">
              <span className="text-white font-bold text-sm">T</span>
            </div>
            <div>
              <p className="text-white text-sm font-bold leading-tight">Titan Partners</p>
              <p className="text-blue-400 text-xs">Admin Panel</p>
            </div>
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="md:hidden p-1 rounded text-slate-400 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        {/* Admin badge */}
        <div className="px-4 py-3 border-b border-slate-800 shrink-0">
          <p className="text-white text-sm font-semibold">Admin Test</p>
          <span className="inline-block mt-0.5 px-2 py-0.5 bg-blue-600/20 text-blue-400 text-xs rounded font-medium">
            Admin
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {menuItems.map((item) => (
            <NavItem key={item.label} item={item} onNavigate={() => setIsOpen(false)} />
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-slate-800 p-3 shrink-0">
          <div className="flex items-center gap-2 px-3 py-2 mb-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs text-green-400 font-medium">System Online</span>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-red-950/30 hover:text-red-400 transition text-sm font-medium"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile FAB */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed bottom-6 right-6 z-40 bg-blue-600 hover:bg-blue-700 text-white p-3.5 rounded-full shadow-lg"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </>
  );
}