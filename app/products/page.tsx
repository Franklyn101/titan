import { tradingProducts, cryptoAssets } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Trading Products | Forex, Stocks, Commodities & Crypto',
  description: 'Trade multiple asset classes including forex, stocks, commodities, indices, and cryptocurrencies'
};

export default function ProductsPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 bg-gradient-to-br from-slate-900 to-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Trading Products
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl">
            Access 150+ tradable assets across 6 major market categories
          </p>
        </div>
      </section>

      {/* Trading Markets */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Available Markets</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tradingProducts.map((product, idx) => (
              <div key={idx} className="bg-slate-900/50 border border-slate-800 rounded-lg p-8 hover:border-blue-500/50 transition-all text-center group cursor-pointer hover:shadow-lg hover:shadow-blue-500/10">
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">{product.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                <p className="text-slate-400 mb-4">{product.description}</p>
                <div className="text-sm text-blue-400">Trade now →</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Market Details */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12">Market Details</h2>
          <div className="space-y-8">
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8">
              <h3 className="text-xl font-bold text-white mb-4">💱 Forex Trading</h3>
              <p className="text-slate-400 mb-4">Trade major, minor, and exotic currency pairs with tight spreads starting from 1.2 pips. Leverage up to 1:500 available for professional accounts.</p>
              <div className="text-sm text-slate-500">Trading Hours: 24/5 | Minimum Spread: 0.1 pips | Leverage: 1:30 - 1:500</div>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8">
              <h3 className="text-xl font-bold text-white mb-4">📊 Share Trading</h3>
              <p className="text-slate-400 mb-4">Access 1000+ global stocks from the world's top exchanges including NYSE, NASDAQ, and LSE with zero commissions on select accounts.</p>
              <div className="text-sm text-slate-500">Hours: Market hours | Stocks: 1000+ | Dividends: Reinvestable</div>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8">
              <h3 className="text-xl font-bold text-white mb-4">📈 Indices</h3>
              <p className="text-slate-400 mb-4">Trade major global indices like S&P 500, DAX, FTSE 100, and Nikkei with enhanced liquidity and tight spreads.</p>
              <div className="text-sm text-slate-500">Products: 15+ Indices | Market Hours: 24/5 | Spread: From 0.5 points</div>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8">
              <h3 className="text-xl font-bold text-white mb-4">🥇 Commodities</h3>
              <p className="text-slate-400 mb-4">Trade precious metals (Gold, Silver), energies (Oil, Gas), and agricultural commodities with professional-grade tools.</p>
              <div className="text-sm text-slate-500">Assets: Gold, Silver, Oil, Gas | Hours: 24/5 | Minimum Spread: 0.3 pips</div>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8">
              <h3 className="text-xl font-bold text-white mb-4">₿ Cryptocurrencies</h3>
              <p className="text-slate-400 mb-4">Trade 20+ cryptocurrencies including Bitcoin, Ethereum, and altcoins with margin trading and 24/7 market access.</p>
              <div className="text-sm text-slate-500">Assets: 20+ | Market Hours: 24/7 | Leverage: 1:2 - 1:50</div>
            </div>
          </div>
        </div>
      </section>

      {/* Crypto Assets */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Popular Cryptocurrencies</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {cryptoAssets.map((crypto, idx) => (
              <div key={idx} className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 flex items-center justify-between hover:border-blue-500/50 transition-all">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{crypto.icon}</span>
                    <div>
                      <h3 className="text-lg font-bold text-white">{crypto.name}</h3>
                      <p className="text-slate-400 text-sm">{crypto.symbol}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-white">{crypto.price}</p>
                  <p className="text-green-400 text-sm">{crypto.change}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 text-center bg-slate-900/30 border-t border-slate-800">
        <h2 className="text-3xl font-bold text-white mb-6">Start Trading Multiple Assets Today</h2>
        <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
          Choose from 150+ tradable instruments across all major asset classes
        </p>
        <Link href="/register">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg h-12 px-8">
            Open Trading Account
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </section>
    </main>
  );
}
