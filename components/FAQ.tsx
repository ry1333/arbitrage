import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Is arbitrage betting legal?',
    answer: 'Yes, sports arbitrage betting is legal in most jurisdictions where sports betting is regulated. It is simply the act of taking advantage of price discrepancies in the market.'
  },
  {
    question: 'Do I need accounts at multiple sportsbooks?',
    answer: 'Yes. To successfully execute an arbitrage trade, you need to place opposing bets on different platforms. We recommend having accounts at 3-5 major books plus Kalshi.'
  },
  {
    question: 'How accurate is the data?',
    answer: 'Our Pro plan refreshes data every 3 seconds directly from sportsbook APIs and data aggregators. However, odds move fast, so speed of execution is key.'
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 lg:py-28" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold font-display text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-surface-dark border border-border-dark rounded-lg overflow-hidden">
              <button 
                onClick={() => toggle(index)}
                className="flex items-center justify-between w-full p-4 text-left cursor-pointer focus:outline-none"
              >
                <span className="font-medium text-white">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-4 pb-4 text-gray-400 text-sm leading-relaxed border-t border-border-dark/50 pt-4">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;