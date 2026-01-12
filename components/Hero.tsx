import React from 'react';
import { PlayCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import Terminal from './Terminal';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 grid-bg bg-grid-pattern opacity-[0.07] pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Hero Content */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 self-center lg:self-start px-3 py-1 rounded-full bg-surface-dark border border-border-dark w-fit">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-medium text-primary uppercase tracking-wider font-display">Live Scanner v2.0 Active</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display leading-tight tracking-tight">
              Spot <span className="text-primary glow-text">Kalshi</span> vs Sportsbook Gaps in <span className="italic text-gray-400">Seconds</span>
            </h1>
            
            <p className="text-lg text-gray-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              The first AI-powered arbitrage scanner built for the prediction market economy. Stop guessing with gut feelings, start calculating with pure math.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button className="h-12 px-8 rounded-lg bg-primary hover:bg-primary-dark text-background-dark font-bold text-base transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group">
                <span>Start Free Trial</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="h-12 px-8 rounded-lg bg-surface-dark border border-border-dark hover:bg-border-dark text-white font-bold text-base transition-all flex items-center justify-center gap-2">
                <PlayCircle className="w-5 h-5" />
                <span>View Live Demo</span>
              </button>
            </div>
            
            <div className="pt-6 flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Real-time data</span>
              </div>
            </div>
          </div>
          
          {/* Live Terminal Visual */}
          <div className="lg:col-span-6 w-full">
            <Terminal />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;