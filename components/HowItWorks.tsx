import { steps } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 to-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Get started in four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8 text-center h-full hover:border-blue-500/50 transition-all duration-300">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-4 mx-auto">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400">{step.description}</p>
              </div>
              
              {idx < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/4 right-0 transform translate-x-1/2">
                  <ArrowRight className="w-6 h-6 text-blue-600" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
