import { steps } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'How It Works | Titan Partners Trading',
  description: 'Learn how to get started trading in 4 simple steps'
};

export default function HowItWorksPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 bg-gradient-to-br from-slate-900 to-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            How It Works
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl">
            Start trading in just 4 simple steps
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          {steps.map((step, idx) => (
            <div key={idx} className="flex gap-8 mb-16 last:mb-0">
              {/* Step Number */}
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">{step.number}</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pt-2">
                <h2 className="text-2xl font-bold text-white mb-3">{step.title}</h2>
                <p className="text-slate-400 mb-4">{step.description}</p>

                {/* Step Details */}
                {idx === 0 && (
                  <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 mt-6">
                    <h4 className="font-bold text-white mb-3">What you need:</h4>
                    <ul className="space-y-2 text-slate-300">
                      <li>• Valid email address</li>
                      <li>• Phone number for verification</li>
                      <li>• Identity verification (ID or passport)</li>
                      <li>• Takes only 5-10 minutes</li>
                    </ul>
                  </div>
                )}
                {idx === 1 && (
                  <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 mt-6">
                    <h4 className="font-bold text-white mb-3">Payment options:</h4>
                    <ul className="space-y-2 text-slate-300">
                      <li>• Bank transfer / Wire</li>
                      <li>• Credit/Debit cards</li>
                      <li>• E-wallets (Skrill, Neteller)</li>
                      <li>• Cryptocurrencies</li>
                    </ul>
                  </div>
                )}
                {idx === 2 && (
                  <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 mt-6">
                    <h4 className="font-bold text-white mb-3">Ready to trade:</h4>
                    <ul className="space-y-2 text-slate-300">
                      <li>• Access your live trading account</li>
                      <li>• Choose your trading platform</li>
                      <li>• Execute your first trade</li>
                      <li>• Monitor real-time positions</li>
                    </ul>
                  </div>
                )}
                {idx === 3 && (
                  <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 mt-6">
                    <h4 className="font-bold text-white mb-3">Continue learning:</h4>
                    <ul className="space-y-2 text-slate-300">
                      <li>• Access our educational resources</li>
                      <li>• Join webinars and trading signals</li>
                      <li>• Use advanced analysis tools</li>
                      <li>• Optimize your trading strategy</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Visual */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-slate-900/30 border-y border-slate-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">From Sign-Up to Trading in Minutes</h2>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1 text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">5 min</div>
              <p className="text-slate-400">Account Creation</p>
            </div>
            <div className="hidden md:block text-2xl text-slate-600">→</div>
            <div className="flex-1 text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">2 min</div>
              <p className="text-slate-400">Verification</p>
            </div>
            <div className="hidden md:block text-2xl text-slate-600">→</div>
            <div className="flex-1 text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">3 min</div>
              <p className="text-slate-400">Deposit</p>
            </div>
            <div className="hidden md:block text-2xl text-slate-600">→</div>
            <div className="flex-1 text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">Ready</div>
              <p className="text-slate-400">Start Trading</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                q: "How long does verification take?",
                a: "Most accounts are verified within 2-5 minutes. Some may require additional review and take up to 24 hours."
              },
              {
                q: "What is the minimum deposit?",
                a: "The minimum deposit varies by account type, starting from $50 for basic accounts and $250+ for professional accounts."
              },
              {
                q: "Can I trade immediately after deposit?",
                a: "Yes, once your deposit is processed (usually within minutes), you can start trading immediately."
              },
              {
                q: "Is there a demo account?",
                a: "Yes, we offer free demo accounts with virtual funds so you can practice trading without real money."
              },
              {
                q: "What trading platforms do you offer?",
                a: "We offer MT4, MT5, and our proprietary web-based platform accessible on desktop and mobile."
              },
              {
                q: "How do I withdraw my profits?",
                a: "Withdrawals are processed quickly using the same method you used to deposit. Most withdrawals are completed within 1-2 business days."
              }
            ].map((faq, idx) => (
              <div key={idx} className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
                <h3 className="text-lg font-bold text-white mb-3">{faq.q}</h3>
                <p className="text-slate-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 text-center bg-slate-900/30 border-t border-slate-800">
        <h2 className="text-3xl font-bold text-white mb-6">Ready to Get Started?</h2>
        <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
          Follow these 4 simple steps and start trading global markets today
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
