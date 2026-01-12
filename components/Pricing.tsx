import React from 'react';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    price: '$0',
    description: '15 min delayed data',
    features: ['15 min delayed data', 'Top 5 Sportsbooks', 'Basic Dashboard'],
    cta: 'Get Started',
    popular: false,
    border: 'border-border-dark'
  },
  {
    name: 'Pro',
    price: '$49',
    description: 'Real-time Data (3s latency)',
    features: ['Real-time Data (3s latency)', 'All 25+ Sportsbooks + Kalshi', 'SMS & Email Alerts', 'Unlimited Scanning'],
    cta: 'Start 7-Day Trial',
    popular: true,
    border: 'border-primary'
  },
  {
    name: 'Syndicate',
    price: '$199',
    description: 'Everything in Pro',
    features: ['Everything in Pro', 'API Access', '5 User Seats', 'Dedicated Support'],
    cta: 'Contact Sales',
    popular: false,
    border: 'border-border-dark'
  }
];

const Pricing: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#0e1315] relative" id="pricing">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-border-dark to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-400">Choose the speed that fits your strategy.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, index) => (
            <div 
              key={index} 
              className={`p-8 rounded-2xl bg-surface-dark border ${tier.border} flex flex-col relative ${tier.popular ? 'transform md:-translate-y-4 shadow-[0_0_30px_rgba(13,185,242,0.1)]' : ''}`}
            >
              {tier.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-background-dark text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Most Popular
                </div>
              )}
              
              <div className="mb-4">
                <h3 className="text-xl font-bold text-white font-display">{tier.name}</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-bold text-white">{tier.price}</span>
                  <span className="ml-2 text-gray-500">/month</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-primary mt-0.5" />
                    <span dangerouslySetInnerHTML={{ __html: feature.replace('Real-time Data', '<span class="font-bold text-white">Real-time Data</span>') }}></span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-lg font-bold transition-colors ${tier.popular ? 'bg-primary hover:bg-primary-dark text-background-dark shadow-lg shadow-primary/20' : 'border border-border-dark bg-transparent hover:bg-border-dark text-white'}`}>
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;