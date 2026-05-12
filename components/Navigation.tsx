'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed w-full top-0 z-50 bg-slate-950/95 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">T</span>
            </div>
            <span className="text-xl font-bold text-white hidden sm:inline">Titan Partners</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link href="/features" className="text-slate-300 hover:text-white transition">Features</Link>
            <Link href="/products" className="text-slate-300 hover:text-white transition">Products</Link>
            <Link href="/plans" className="text-slate-300 hover:text-white transition">Plans</Link>
            <Link href="/how-it-works" className="text-slate-300 hover:text-white transition">How It Works</Link>
            <Link href="/about" className="text-slate-300 hover:text-white transition">About</Link>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex gap-4">
            <Link href="/login">
              <Button variant="outline" className="border-blue-500 text-blue-400 hover:bg-blue-500/10">
                Sign In
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-blue-600 hover:bg-blue-700">
                Create Account
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-300 hover:text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link href="/features" onClick={closeMenu} className="block text-slate-300 hover:text-white py-2">Features</Link>
            <Link href="/products" onClick={closeMenu} className="block text-slate-300 hover:text-white py-2">Products</Link>
            <Link href="/plans" onClick={closeMenu} className="block text-slate-300 hover:text-white py-2">Plans</Link>
            <Link href="/how-it-works" onClick={closeMenu} className="block text-slate-300 hover:text-white py-2">How It Works</Link>
            <Link href="/about" onClick={closeMenu} className="block text-slate-300 hover:text-white py-2">About</Link>
            <div className="pt-4 space-y-2">
              <Link href="/login" onClick={closeMenu} className="block">
                <Button variant="outline" className="w-full border-blue-500 text-blue-400">
                  Sign In
                </Button>
              </Link>
              <Link href="/register" onClick={closeMenu} className="block">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
