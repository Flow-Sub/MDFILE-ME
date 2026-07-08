/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TechPillars from './components/TechPillars';
import Services from './components/Services';
import UvpBento from './components/UvpBento';
import LiveSandbox from './components/LiveSandbox';
import InteractiveEstimator from './components/InteractiveEstimator';
import ContactFaq from './components/ContactFaq';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden antialiased">
      {/* Sleek Floating Header */}
      <Header />

      <main>
        {/* Section 1: Immersive Clear Hero (with direct WhatsApp & Email pills) */}
        <Hero />

        {/* Section 1.5: Tech Pillars Highlight with Smooth Motion Slide-In */}
        <TechPillars />

        {/* Section 2: Services catalog (App, Web, Automation, Scraping, SEO) */}
        <Services />

        {/* Section 3: Value Propositions (Bento Grid) */}
        <UvpBento />

        {/* Section 3.5: Immersive Live Interactive Engine Simulator */}
        {/* <LiveSandbox /> */}

        {/* Section 4: Dynamic Project Estimator & Implementation Roadmap */}
        <InteractiveEstimator />

        {/* Section 5: Credibility & Contact (Testimonials, FAQs, Instant WhatsApp form) */}
        <ContactFaq />
      </main>

      {/* Modern Informative Footer */}
      <Footer />
    </div>
  );
}
