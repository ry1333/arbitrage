import React from 'react';
import { Database, Sliders, Flag } from 'lucide-react';

const steps = [
  {
    icon: Database,
    title: '1. Collect',
    description: 'We scrape real-time odds from Kalshi, Polymarket, and 20+ major sportsbooks instantly.'
  },
  {
    icon: Sliders,
    title: '2. Normalize',
    description: 'Our AI standardizes diverse data formats into a single comparable metric, adjusting for vigorous fees.'
  },
  {
    icon: Flag,
    title: '3. Flag',
    description: 'The system highlights positive EV gaps and alerts you immediately via SMS or Dashboard.'
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 relative" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Arbitrage Engineering, Simplified</h2>
          <p className="text-gray-400">Our engine processes millions of data points per second so you don't have to.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-border-dark via-primary/30 to-border-dark z-0"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-2xl bg-surface-dark border border-border-dark flex items-center justify-center mb-6 shadow-lg group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(13,185,242,0.15)] transition-all duration-300 bg-[#151b1e]">
                <step.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 font-display">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed px-4">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;