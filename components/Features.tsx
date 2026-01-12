import React from 'react';
import { Zap, Calculator, ScrollText, Bell, ArrowRightLeft, Shield } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Real-time Latency',
    description: 'Odds update every 3 seconds. Beat the market correction before the books adjust.'
  },
  {
    icon: Calculator,
    title: 'EV+ Calculator',
    description: 'Automatically calculates Expected Value based on historical hit rates and Kelly Criterion sizing.'
  },
  {
    icon: ScrollText,
    title: 'Historical Backtesting',
    description: 'See how specific arbitrage strategies would have performed over the last NFL season.'
  },
  {
    icon: Bell,
    title: 'Instant Alerts',
    description: 'Set custom filters for ROI% and get notified via SMS, Email, or Webhook instantly.'
  },
  {
    icon: ArrowRightLeft,
    title: 'Cross-Book Comparison',
    description: 'Compare Kalshi\'s "Yes/No" markets directly against traditional moneyline odds.'
  },
  {
    icon: Shield,
    title: 'Bankroll Management',
    description: 'Integrated tools to track your total exposure and profit across all platforms.'
  }
];

const Features: React.FC = () => {
  return (
    <section className="py-12 bg-surface-dark/30 border-y border-border-dark" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="p-6 rounded-xl bg-surface-dark border border-border-dark hover:border-primary/30 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-[#111618] flex items-center justify-center mb-4 group-hover:text-primary transition-colors border border-border-dark">
                <feature.icon className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold font-display text-white mb-2">{feature.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;