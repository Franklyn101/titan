import { trustFeatures } from '@/lib/data';
import { Shield, CheckCircle2 } from 'lucide-react';

export function Trust() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Trust & Security
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Your safety and security are our top priorities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {trustFeatures.map((feature, idx) => (
            <div
              key={idx}
              className="flex gap-4 bg-slate-900/50 border border-slate-800 rounded-lg p-8 hover:border-blue-500/50 transition-all"
            >
              <CheckCircle2 className="w-8 h-8 text-blue-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-gradient-to-r from-blue-600/20 via-slate-900 to-blue-600/20 border border-blue-500/30 rounded-lg p-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-blue-400" />
            <h3 className="text-2xl font-bold text-white">Industry Recognized</h3>
          </div>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Titan Partners operates with full regulatory compliance and maintains the highest standards of financial security and transparency.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-slate-800/50 rounded px-4 py-2 text-slate-300 text-sm">🏆 Best Trading Platform</div>
            <div className="bg-slate-800/50 rounded px-4 py-2 text-slate-300 text-sm">⭐ 5-Star Rating</div>
            <div className="bg-slate-800/50 rounded px-4 py-2 text-slate-300 text-sm">✓ Regulated</div>
          </div>
        </div>
      </div>
    </section>
  );
}
