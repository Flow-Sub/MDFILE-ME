/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Mail, Phone, Code2, Menu, X, ArrowRight, Zap } from 'lucide-react';
import { agencyContactInfo } from '../data';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Services', target: 'services' },
    { name: 'Value Prop', target: 'value-prop' },
    { name: 'Cost Estimator', target: 'estimator' },
    { name: 'Testimonials', target: 'testimonials' },
    { name: 'FAQ', target: 'faq' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3 sm:px-6 md:py-4 transition-all duration-300">
      <div 
        className={`mx-auto max-w-7xl transition-all duration-300 rounded-2xl border ${
          scrolled 
            ? 'bg-slate-950/80 backdrop-blur-xl border-slate-800/80 shadow-lg shadow-slate-950/20 px-4 py-3 md:px-6' 
            : 'bg-transparent border-transparent px-2 py-3'
        } flex items-center justify-between`}
      >
        {/* Logo */}
        <div 
          onClick={() => scrollToSection('hero')} 
          className="flex items-center cursor-pointer group"
          id="header-logo-container"
        >
          <div className="relative h-14 rounded-xl overflow-hidden border border-slate-900 bg-slate-950 transition-transform duration-300 group-hover:scale-105 shadow-md shadow-slate-950/50">
            <img 
              src="https://plain-eeur-prod-public.komododecks.com/202607/10/CqnmwZXNMIOZDoE3nIlj/image.png" 
              alt="Swift Automation" 
              className="h-full w-auto object-contain block"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => scrollToSection(link.target)}
              className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg transition-colors hover:bg-slate-800/30"
              id={`nav-link-${link.target}`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Action Controls & Contact Pill */}
        <div className="hidden md:flex items-center gap-3">
          {/* Quick WhatsApp Chat Button */}
          <a 
            href={`https://wa.me/${agencyContactInfo.whatsapp.replace('+', '')}?text=Hi%20Swift%20Automation!%20I'd%20like%20to%20discuss%20a%20project%20for%20my%20business.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-950/25 hover:bg-emerald-950/45 border border-emerald-900/40 hover:border-emerald-500/60 text-emerald-400 text-xs font-semibold font-mono transition-all duration-300 shadow-md shadow-emerald-950/20 active:scale-95 cursor-pointer"
            title="Chat on WhatsApp"
            id="header-shortcut-whatsapp"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Chat</span>
          </a>

          {/* Quick Email Button */}
          <a 
            href={`mailto:${agencyContactInfo.email}?subject=Project%20Inquiry`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-950/25 hover:bg-indigo-950/45 border border-indigo-900/40 hover:border-indigo-500/60 text-indigo-400 text-xs font-semibold font-mono transition-all duration-300 shadow-md shadow-indigo-950/20 active:scale-95 cursor-pointer"
            title="Send an Email"
            id="header-shortcut-email"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>

          <button
            onClick={() => scrollToSection('estimator')}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 rounded-xl transition-all shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-95 group"
            id="header-cta-build"
          >
            Estimate Cost
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Active mobile fast-contact shortcuts */}
          <a 
            href={`https://wa.me/${agencyContactInfo.whatsapp.replace('+', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center h-9 w-9 text-emerald-400 bg-slate-900 border border-slate-800 rounded-lg active:bg-slate-800"
            id="mobile-header-whatsapp-icon"
          >
            <MessageSquare className="h-4 w-4" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center justify-center h-9 w-9 text-slate-300 bg-slate-900 border border-slate-800 rounded-lg active:bg-slate-800"
            id="mobile-menu-hamburger"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-20 left-4 right-4 z-40 bg-slate-950/95 backdrop-blur-2xl border border-slate-800 rounded-2xl p-5 shadow-2xl flex flex-col gap-4 md:hidden"
            id="mobile-nav-drawer"
          >
            <div className="text-xs font-mono text-slate-400 uppercase tracking-widest pb-2 border-b border-slate-900">
              Navigation
            </div>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.target}
                  onClick={() => scrollToSection(link.target)}
                  className="w-full text-left px-3 py-2.5 text-base font-medium text-slate-200 hover:text-white rounded-lg active:bg-slate-900 transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </div>

            <div className="text-xs font-mono text-slate-400 uppercase tracking-widest pt-2 pb-2 border-b border-slate-900">
              Direct Channels
            </div>
            <div className="grid grid-cols-2 gap-2">
              <a 
                href={`https://wa.me/${agencyContactInfo.whatsapp.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 rounded-xl bg-emerald-950/30 border border-emerald-900/50 text-emerald-400 font-semibold text-sm active:bg-emerald-900/40 transition-all"
              >
                <MessageSquare className="h-4 w-4" />
                WhatsApp
              </a>
              <a 
                href={`mailto:${agencyContactInfo.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 rounded-xl bg-indigo-950/30 border border-indigo-900/50 text-indigo-400 font-semibold text-sm active:bg-indigo-900/40 transition-all"
              >
                <Mail className="h-4 w-4" />
                Email Us
              </a>
            </div>

            <button
              onClick={() => scrollToSection('estimator')}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-emerald-600 rounded-xl active:scale-95 transition-all"
            >
              Get Free Estimate
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
