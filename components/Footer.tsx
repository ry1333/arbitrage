import React from 'react';
import { Activity, Twitter, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0b0f11] border-t border-border-dark pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-6 h-6 text-primary" />
              <h2 className="text-white text-lg font-bold font-display">LineLens</h2>
            </div>
            <p className="text-gray-500 text-sm mb-6">
              The ultimate tool for the modern sports trader. Find the edge, every time.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 font-display">Product</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Scanner</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Dashboard</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">API</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 font-display">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Guide to Arbitrage</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 font-display">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
          
        </div>
        
        <div className="border-t border-border-dark pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-xs">© 2023 LineLens Inc. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="mt-8 p-4 bg-[#111618] border border-border-dark rounded text-xs text-gray-500 text-center leading-relaxed">
            <strong className="text-gray-400 block mb-1">DISCLAIMER: INFORMATIONAL PURPOSES ONLY</strong>
            LineLens provides data and analytics for informational purposes only. We do not provide financial advice, betting advice, or recommendations. Sports betting and prediction markets involve significant risk, including the loss of principal. Please bet responsibly. If you or someone you know has a gambling problem, crisis counseling and referral services can be accessed by calling 1-800-GAMBLER.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;