import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Partners from './components/Partners';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import DashboardPreview from './components/DashboardPreview';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background-dark min-h-screen text-white overflow-x-hidden antialiased selection:bg-primary selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <HowItWorks />
        <Features />
        <DashboardPreview />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;