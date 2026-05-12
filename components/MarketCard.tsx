'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';

interface MarketCardProps {
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  icon: string;
}

export function MarketCard({
  name,
  symbol,
  price,
  change24h,
}: MarketCardProps) {
  const isPositive = change24h >= 0;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-gray-600 text-xs font-medium uppercase tracking-wide">{name}</p>
          <p className="text-gray-900 font-bold text-base">{symbol}</p>
        </div>
        <div className={isPositive ? 'text-green-600' : 'text-red-600'}>
          {isPositive ? (
            <TrendingUp className="w-5 h-5" />
          ) : (
            <TrendingDown className="w-5 h-5" />
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div>
          <p className="text-gray-900 text-lg font-bold">
            ${price.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        </div>
        <div
          className={`text-sm font-semibold ${
            isPositive
              ? 'text-green-600'
              : 'text-red-600'
          }`}
        >
          {isPositive ? '+' : ''}{change24h.toFixed(2)}%
        </div>
      </div>
    </div>
  );
}
