'use client';

import { useState } from 'react';
import { tradingPlans } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

export function Plans() {
  const [activeTab, setActiveTab] = useState<'forex' | 'stocks' | 'crypto' | 'real-estate'>('forex');

  const plans = tradingPlans[activeTab];

  return (
    <section id="plans" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Trading Plans
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Choose the plan that fits your trading style and capital
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(['forex', 'stocks', 'crypto', 'real-estate'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-lg p-8 transition-all duration-300 relative ${
                plan.popular
                  ? 'bg-gradient-to-br from-blue-600 to-blue-700 border-2 border-blue-500 shadow-lg shadow-blue-500/20 md:scale-105'
                  : 'bg-slate-900/50 border border-slate-800 hover:border-blue-500/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-yellow-500 text-slate-900 px-3 py-1 rounded-full text-xs font-bold">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <h3 className={`text-2xl font-bold mb-6 ${
                plan.popular ? 'text-white' : 'text-white'
              }`}>
                {plan.name}
              </h3>

              <div className={`text-3xl font-bold mb-2 ${
                plan.popular ? 'text-white' : 'text-blue-400'
              }`}>
                {plan.minDeposit}
              </div>
              <p className={`mb-6 ${
                plan.popular ? 'text-blue-100' : 'text-slate-400'
              }`}>
                Minimum deposit
              </p>

              {/* Additional Details */}
              {activeTab === 'forex' && (
                <>
                  <div className={`mb-4 ${plan.popular ? 'text-blue-100' : 'text-slate-400'}`}>
                    <p className="font-semibold">Leverage: <span className={plan.popular ? 'text-white' : 'text-blue-400'}>{plan.leverage}</span></p>
                    <p className="font-semibold mt-2">Spread: <span className={plan.popular ? 'text-white' : 'text-blue-400'}>{plan.spread}</span></p>
                  </div>
                </>
              )}

              <div className="border-t border-slate-700 my-6"></div>

              <div className="space-y-3 mb-8">
                {plan.features.map((feature, fidx) => (
                  <div key={fidx} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      plan.popular ? 'text-white' : 'text-blue-400'
                    }`} />
                    <span className={`text-sm ${
                      plan.popular ? 'text-white' : 'text-slate-300'
                    }`}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <Button className={`w-full font-semibold py-2 ${
                plan.popular
                  ? 'bg-white text-blue-600 hover:bg-slate-100'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}>
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
