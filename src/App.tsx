/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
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

      {/* Floating WhatsApp Action Button with glowing pulsation and hover tooltip */}
      <motion.a
        href="https://wa.me/966592045088"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center p-3.5 rounded-full bg-emerald-500 text-white shadow-[0_0_25px_rgba(16,185,129,0.55)] hover:bg-emerald-400 hover:shadow-[0_0_35px_rgba(16,185,129,0.75)] transition-all duration-300 cursor-pointer group"
        aria-label="Chat with Abdul Qayyum on WhatsApp"
        id="floating-whatsapp-btn"
      >
        <span className="absolute right-full mr-3.5 py-1.5 px-3.5 rounded-2xl bg-slate-950/95 text-white border border-slate-800/80 text-[10px] font-extrabold font-mono tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-2xl">
          CHAT INSTANT
        </span>
        <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping -z-10" />
        <MessageCircle className="h-6 w-6 fill-current text-white" />
      </motion.a>
    </div>
  );
}
