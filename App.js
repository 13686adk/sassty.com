import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ApiBanner from './components/ApiBanner';
import Services from './components/Services';
import PaymentMethods from './components/PaymentMethods';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Stats from './components/Stats';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Features />
      <ApiBanner />
      <Services />
      <PaymentMethods />
      <HowItWorks />
      <Testimonials />
      <Stats />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
