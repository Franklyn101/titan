'use client';

import { useState, useEffect } from 'react';
import { MarketCard } from './MarketCard';
import { Loader } from 'lucide-react';

interface Market {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  icon: string;
  category: string;
}

interface MarketData {
  crypto: Market[];
  forex: Market[];
  indices: Market[];
  bonds: Market[];
  futures: Market[];
}

type TabType = 'crypto' | 'forex' | 'indices' | 'bonds' | 'futures';

const tabs: { id: TabType; label: string; icon: string }[] = [
  { id: 'crypto', label: 'Crypto', icon: '₿' },
  { id: 'forex', label: 'Forex', icon: '💱' },
  { id: 'indices', label: 'Indices', icon: '📊' },
  { id: 'bonds', label: 'Bonds & Commodities', icon: '📈' },
  { id: 'futures', label: 'Futures', icon: '⚡' },
];

export function MarketOverview() {
  const [activeTab, setActiveTab] = useState<TabType>('crypto');
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<string>('');

  const fetchMarketData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/market-data', {
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error('Failed to fetch market data');
      }

      const data = await response.json();
      setMarketData(data.data);
      setLastUpdate(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('[v0] Market data fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMarketData();

    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchMarketData, 30000);

    return () => clearInterval(interval);
  }, []);

  if (error && !marketData) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <p className="text-red-600">Failed to load market data: {error}</p>
          </div>
        </div>
      </section>
    );
  }

  const currentMarkets = marketData ? marketData[activeTab] : [];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Live Market Overview</h2>
          <p className="text-gray-600">
            Real-time market data updated every 30 seconds
            {lastUpdate && <span className="ml-4 text-sm text-gray-500">Last update: {lastUpdate}</span>}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto gap-2 mb-8 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 font-medium whitespace-nowrap transition border-b-2 ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Market Cards */}
        <div className="relative">
          {loading && !marketData ? (
            <div className="flex items-center justify-center py-20">
              <Loader className="w-8 h-8 text-blue-600 animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {currentMarkets.map((market) => (
                <MarketCard
                  key={market.id}
                  name={market.name}
                  symbol={market.symbol}
                  price={market.price}
                  change24h={market.change24h}
                  icon={market.icon}
                />
              ))}
            </div>
          )}

          {/* Auto-refresh indicator */}
          <div className="mt-8 flex items-center justify-center gap-2 text-gray-500 text-sm">
            <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
            <span>Live data • Auto-refreshing every 30 seconds</span>
          </div>
        </div>
      </div>
    </section>
  );
}
