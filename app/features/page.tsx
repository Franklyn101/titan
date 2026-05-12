import { features, trustFeatures } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Features | Titan Partners Trading Platform',
  description: 'Explore our powerful trading features including real-time data, secure trading, and professional tools.'
};

export default function FeaturesPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 bg-gradient-to-br from-slate-900 to-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Powerful Trading Features
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl">
            Everything you need to trade successfully in global financial markets
          </p>
        </div>
      </section>

      {/* Main Features Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-slate-900/50 border border-slate-800 rounded-lg p-8 hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-500/10">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-slate-900/30 border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Why Traders Trust Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {trustFeatures.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Tools */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border border-blue-500/30 rounded-lg p-12">
            <h2 className="text-3xl font-bold text-white mb-4">Professional Trading Tools</h2>
            <p className="text-slate-300 mb-8">Our platform includes advanced charting tools, technical indicators, and market analysis features that rival professional trading terminals.</p>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-white mb-2">Advanced Charts</h3>
                <p className="text-slate-400">Multiple timeframes, 50+ technical indicators, and drawing tools</p>
              </div>
              <div>
                <h3 className="font-bold text-white mb-2">Economic Calendar</h3>
                <p className="text-slate-400">Real-time economic events that impact global markets</p>
              </div>
              <div>
                <h3 className="font-bold text-white mb-2">Market News</h3>
                <p className="text-slate-400">Live news feed with analysis and expert commentary</p>
              </div>
              <div>
                <h3 className="font-bold text-white mb-2">Risk Management</h3>
                <p className="text-slate-400">Advanced stop-loss and take-profit settings</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">Ready to Experience These Features?</h2>
        <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
          Start trading with our full suite of professional tools and features today
        </p>
        <Link href="/register">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg h-12 px-8">
            Create Account Now
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </section>
    </main>
  );
}
