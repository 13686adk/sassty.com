import React from 'react';
import Hero from '../components/Hero';
import Trust from '../components/Trust';
import ApiSection from '../components/ApiSection';
import Services from '../components/Services';
import PaymentMethods from '../components/PaymentMethods';
import GetStarted from '../components/GetStarted';
import Testimonials from '../components/Testimonials';
import Stats from '../components/Stats';
import FAQ from '../components/FAQ';
import CTA from '../components/CTA';

const Home = () => (
  <main>
    <Hero />
    <Trust />
    <ApiSection />
    <Services />
    <PaymentMethods />
    <GetStarted />
    <Testimonials />
    <Stats />
    <FAQ />
    <CTA />
  </main>
);

export default Home;
