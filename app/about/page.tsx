import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Award, Users, Globe, Zap } from 'lucide-react';

export const metadata = {
  title: 'About Titan Partners | Trading Platform',
  description: 'Learn about Titan Partners, a leading online trading platform trusted by thousands of traders worldwide.'
};

export default function AboutPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 bg-gradient-to-br from-slate-900 to-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            About Titan Partners
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl">
            Empowering traders worldwide with world-class platforms and tools
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8">Our Story</h2>
          <div className="space-y-6 text-slate-400">
            <p>
              Founded in 2015, Titan Partners emerged from a vision to democratize access to global financial markets. We recognized that traders of all levels deserved a platform that combined professional-grade tools with an intuitive user experience.
            </p>
            <p>
              Over the past 8+ years, we've grown to become one of the most trusted names in online trading, serving traders from over 180 countries. Our commitment to innovation, transparency, and customer success has never wavered.
            </p>
            <p>
              Today, Titan Partners processes over $250 million in daily trading volume and maintains a community of 50,000+ active traders. We continue to invest heavily in technology and education to help our clients succeed in their trading journey.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-slate-900/30 border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8">
              <Award className="w-10 h-10 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Excellence</h3>
              <p className="text-slate-400">
                We strive for excellence in everything we do - from platform development to customer support. Our standards are uncompromising.
              </p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8">
              <Globe className="w-10 h-10 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Transparency</h3>
              <p className="text-slate-400">
                We believe in complete transparency with our traders. No hidden fees, no surprises - just honest and fair trading.
              </p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8">
              <Users className="w-10 h-10 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Customer-Centric</h3>
              <p className="text-slate-400">
                Your success is our success. We continuously improve our services based on trader feedback and market needs.
              </p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8">
              <Zap className="w-10 h-10 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Innovation</h3>
              <p className="text-slate-400">
                We leverage cutting-edge technology to deliver fast execution, advanced tools, and seamless experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Milestones */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Key Milestones</h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <p className="text-2xl font-bold text-blue-400">2015</p>
              </div>
              <div className="flex-1 pt-2 pb-8 border-l-2 border-slate-700 pl-6">
                <h3 className="text-lg font-bold text-white mb-2">Founded</h3>
                <p className="text-slate-400">Titan Partners launches with a vision to revolutionize online trading</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <p className="text-2xl font-bold text-blue-400">2017</p>
              </div>
              <div className="flex-1 pt-2 pb-8 border-l-2 border-slate-700 pl-6">
                <h3 className="text-lg font-bold text-white mb-2">10,000 Traders Milestone</h3>
                <p className="text-slate-400">Reached 10,000 active traders and $50M daily trading volume</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <p className="text-2xl font-bold text-blue-400">2019</p>
              </div>
              <div className="flex-1 pt-2 pb-8 border-l-2 border-slate-700 pl-6">
                <h3 className="text-lg font-bold text-white mb-2">Mobile Platform Launch</h3>
                <p className="text-slate-400">Launched our advanced mobile trading app for iOS and Android</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <p className="text-2xl font-bold text-blue-400">2021</p>
              </div>
              <div className="flex-1 pt-2 pb-8 border-l-2 border-slate-700 pl-6">
                <h3 className="text-lg font-bold text-white mb-2">Expansion to 180+ Countries</h3>
                <p className="text-slate-400">Expanded our services to traders in over 180 countries worldwide</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <p className="text-2xl font-bold text-blue-400">2023</p>
              </div>
              <div className="flex-1 pt-2 border-l-2 border-slate-700 pl-6">
                <h3 className="text-lg font-bold text-white mb-2">50,000+ Active Traders</h3>
                <p className="text-slate-400">Surpassed 50,000 active traders and $250M daily trading volume</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-slate-900/30 border-y border-slate-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Why Choose Titan Partners?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Regulated & Licensed - Full compliance with international trading standards",
              "Advanced Technology - State-of-the-art trading platforms and infrastructure",
              "Competitive Spreads - Industry-leading spreads starting from 0.1 pips",
              "Expert Support - 24/7 multilingual customer support team",
              "Educational Resources - Comprehensive learning materials and webinars",
              "Fast Withdrawals - Quick and hassle-free withdrawal processing",
              "Secure Funds - Segregated client accounts and top-tier security",
              "Trading Community - Connect with thousands of like-minded traders"
            ].map((item, idx) => (
              <div key={idx} className="flex gap-3">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-500/20 text-blue-400 mt-1">
                    ✓
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-slate-300">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Our Team</h2>
          <p className="text-slate-400 text-center mb-12">
            Our team consists of experienced traders, software engineers, and customer service professionals dedicated to your success. With combined expertise spanning over 200 years in financial markets and technology, we're committed to providing the best trading experience possible.
          </p>
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8 text-center">
            <p className="text-slate-300 mb-4">
              We're constantly hiring talented individuals who share our passion for trading and technology. If you're interested in joining our team, we'd love to hear from you.
            </p>
            <p className="text-slate-400">
              <a href="mailto:careers@titanpartners.com" className="text-blue-400 hover:underline">careers@titanpartners.com</a>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">Join Thousands of Successful Traders</h2>
        <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
          Become part of the Titan Partners community and take control of your financial future
        </p>
        <Link href="/register">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg h-12 px-8">
            Start Trading Today
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </section>
    </main>
  );
}
