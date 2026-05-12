'use client';

import { useState } from 'react';
import { tradingPlans } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

export default function PlansPage() {
  const [selectedCategory, setSelectedCategory] = useState<'forex' | 'stocks' | 'crypto' | 'real-estate'>('forex');

  const currentPlans = tradingPlans[selectedCategory];

  const categoryLabels = {
    forex: 'Forex Trading',
    stocks: 'Stock Trading',
    crypto: 'Cryptocurrency',
    'real-estate': 'Real Estate'
  };

  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 bg-gradient-to-br from-slate-900 to-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Trading Plans
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl">
            Choose the perfect plan for your trading style and experience level
          </p>
        </div>
      </section>

      {/* Category Selector */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {(Object.keys(tradingPlans) as Array<'forex' | 'stocks' | 'crypto' | 'real-estate'>).map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-bold transition-all ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {categoryLabels[category]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {currentPlans.map((plan, idx) => (
              <div
                key={idx}
                className={`relative rounded-lg border transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-br from-blue-950 to-slate-900 border-blue-500 shadow-lg shadow-blue-500/20'
                    : 'bg-slate-900/50 border-slate-800 hover:border-blue-500/50'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-4">{plan.name}</h3>

                  {plan.minDeposit && (
                    <div className="mb-6">
                      <p className="text-slate-400 text-sm mb-1">Minimum Deposit</p>
                      <p className="text-3xl font-bold text-blue-400">{plan.minDeposit}</p>
                    </div>
                  )}

                  {plan.leverage && (
                    <div className="mb-2">
                      <p className="text-slate-400 text-sm">Leverage</p>
                      <p className="text-white font-bold">{plan.leverage}</p>
                    </div>
                  )}

                  {plan.spread && (
                    <div className="mb-6">
                      <p className="text-slate-400 text-sm">Spread</p>
                      <p className="text-white font-bold">{plan.spread}</p>
                    </div>
                  )}

                  <div className="border-t border-slate-700 pt-6 mb-6">
                    <p className="text-slate-400 text-sm mb-4">Features included</p>
                    <ul className="space-y-3">
                      {plan.features.map((feature, fidx) => (
                        <li key={fidx} className="flex items-center gap-3">
                          <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                          <span className="text-slate-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href="/register" className="block">
                    <Button
                      size="lg"
                      className={`w-full ${
                        plan.popular
                          ? 'bg-blue-600 hover:bg-blue-700'
                          : 'bg-slate-800 hover:bg-slate-700 border border-slate-700'
                      }`}
                    >
                      Get Started
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Info */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-slate-900/30 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Plan Comparison</h2>
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-800/50 border-b border-slate-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-white font-bold">Feature</th>
                    {currentPlans.map((plan, idx) => (
                      <th key={idx} className="px-6 py-4 text-center text-white font-bold">
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  <tr>
                    <td className="px-6 py-4 text-slate-300">Trade Execution</td>
                    {currentPlans.map((_, idx) => (
                      <td key={idx} className="px-6 py-4 text-center">
                        <Check className="w-5 h-5 text-green-400 mx-auto" />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-slate-300">Mobile Trading</td>
                    {currentPlans.map((_, idx) => (
                      <td key={idx} className="px-6 py-4 text-center">
                        <Check className="w-5 h-5 text-green-400 mx-auto" />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-slate-300">24/7 Support</td>
                    {currentPlans.map((_, idx) => (
                      <td key={idx} className="px-6 py-4 text-center">
                        <Check className="w-5 h-5 text-green-400 mx-auto" />
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">Choose Your Trading Plan Today</h2>
        <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
          All plans come with world-class support, advanced tools, and tight spreads
        </p>
        <Link href="/register">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg h-12 px-8">
            Create Account
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </section>
    </main>
  );
}
