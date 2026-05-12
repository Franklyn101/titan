import { cryptoAssets } from '@/lib/data';

export function CryptoSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Cryptocurrency Trading
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Trade major cryptocurrencies with competitive spreads and fast execution
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cryptoAssets.map((crypto, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6 hover:border-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-3xl mb-2">{crypto.icon}</div>
                  <h3 className="text-lg font-bold text-white">{crypto.name}</h3>
                  <p className="text-sm text-slate-400">{crypto.symbol}</p>
                </div>
              </div>
              
              <div className="border-t border-slate-700 pt-4">
                <div className="text-2xl font-bold text-white mb-2">{crypto.price}</div>
                <div className="text-green-400 font-semibold">{crypto.change}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
