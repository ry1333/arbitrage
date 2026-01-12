import React from 'react';
import { Activity } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="size-8 flex items-center justify-center text-primary">
              <Activity className="w-8 h-8" />
            </div>
            <h2 className="text-white text-xl font-bold font-display tracking-tight">LineLens</h2>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#product" className="text-gray-300 hover:text-primary text-sm font-medium transition-colors">Product</a>
            <a href="#how-it-works" className="text-gray-300 hover:text-primary text-sm font-medium transition-colors">How it Works</a>
            <a href="#pricing" className="text-gray-300 hover:text-primary text-sm font-medium transition-colors">Pricing</a>
            <a href="#faq" className="text-gray-300 hover:text-primary text-sm font-medium transition-colors">FAQ</a>
          </div>

          {/* Auth & CTA */}
          <div className="flex items-center gap-4">
            <a href="#" className="hidden sm:block text-gray-300 hover:text-white text-sm font-medium transition-colors">Login</a>
            <button className="flex items-center justify-center rounded-lg h-9 px-4 bg-primary hover:bg-primary-dark text-background-dark text-sm font-bold transition-all shadow-[0_0_15px_rgba(13,185,242,0.3)] hover:shadow-[0_0_20px_rgba(13,185,242,0.5)]">
              Start Scanning
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;