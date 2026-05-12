import { tradingProducts } from '@/lib/data';

export function Products() {
  return (
    <section id="products" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Trade Multiple Markets
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Access diverse trading opportunities across all major asset classes
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {tradingProducts.map((product, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6 text-center hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 cursor-pointer group"
            >
              <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{product.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{product.name}</h3>
              <p className="text-sm text-slate-400">{product.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
