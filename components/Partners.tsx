import React from 'react';

const Partners: React.FC = () => {
  return (
    <section className="border-y border-border-dark bg-[#0d1214] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-mono text-gray-500 mb-6 uppercase tracking-widest">Trusted Data Sources & Partners</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {['KALSHI', 'DraftKings', 'FanDuel', 'Polymarket', 'BetMGM'].map((partner) => (
             <div key={partner} className="text-xl font-bold font-display text-white cursor-default select-none hover:text-primary transition-colors">
               {partner}
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;