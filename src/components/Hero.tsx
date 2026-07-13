/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Mail, MapPin, Clock, ArrowRight, CheckCircle2, Copy, Check, ExternalLink } from 'lucide-react';
import { agencyContactInfo } from '../data';

export default function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmailToClipboard = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(agencyContactInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-slate-950 text-white"
    >
      {/* Dynamic Background Accents with Motion Animations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" id="hero-background-effects">
        {/* Animated Indigo blur */}
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, -20, 0],
            y: [0, -40, 20, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 -left-20 w-[450px] h-[450px] rounded-full bg-indigo-600/15 blur-[120px]" 
        />
        
        {/* Animated Emerald blur */}
        <motion.div 
          animate={{
            scale: [1, 1.3, 0.9, 1],
            x: [0, -40, 30, 0],
            y: [0, 50, -30, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 -right-20 w-[450px] h-[450px] rounded-full bg-emerald-500/10 blur-[120px]" 
        />

        {/* Dynamic Scan Line */}
        <motion.div
          animate={{
            y: ["0%", "100%"],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent top-0"
        />

        {/* Tech grid intersection nodes (small details) */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:2rem_2rem]" />

        {/* Ambient Glowing Glob / Morphing Orb (Uiverse by david_7366) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 opacity-[0.32] hidden md:block select-none">
          <div className="loader" style={{ '--size': 6.5 } as React.CSSProperties}>
            <div className="loader-inner">
              <div className="blob b1"></div>
              <div className="blob b2"></div>
              <div className="blob b3"></div>
              <div className="blob b4"></div>
              <div className="blob b5"></div>
            </div>
          </div>
        </div>

        {/* Smaller Mobile Ambient Glob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 opacity-[0.42] md:hidden select-none">
          <div className="loader" style={{ '--size': 3.5 } as React.CSSProperties}>
            <div className="loader-inner">
              <div className="blob b1"></div>
              <div className="blob b2"></div>
              <div className="blob b3"></div>
              <div className="blob b4"></div>
              <div className="blob b5"></div>
            </div>
          </div>
        </div>

        {/* Floating tech nodes */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/3 left-1/4 w-3 h-3 rounded-full bg-indigo-500/30 border border-indigo-400/50 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
        />

        <motion.div
          animate={{
            y: [0, 25, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-1/3 right-1/4 w-2 h-2 rounded-full bg-emerald-500/30 border border-emerald-400/50 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
        />

        <motion.div
          animate={{
            scale: [0.8, 1.2, 0.8],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-1/4 right-1/3 w-4 h-4 rounded-full border border-sky-500/20 flex items-center justify-center"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-sky-500/40" />
        </motion.div>

        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-25" 
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Meta Badge: Active Status */}
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 shadow-xl mb-6"
          id="hero-active-badge"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          <span className="font-mono text-[11px] font-semibold text-slate-300 uppercase tracking-widest flex items-center gap-1">
            Active in Riyadh • <span className="text-emerald-400">Accepting Consultations</span>
          </span>
        </motion.div>

        {/* Main Title Section */}
        <div className="text-center max-w-4xl mx-auto mb-8" id="hero-headings">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-white mb-6"
          >
            Swift Automats build custom{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
              apps, websites, and automations
            </span>{' '}
            to grow your business.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-sans text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
          >
            Get more customers and eliminate repetitive manual work. We develop tailored <strong className="font-semibold text-white">Software Applications</strong>, launch fast <strong className="font-semibold text-white">Websites</strong>, script <strong className="font-semibold text-white">Workflow Automations</strong>, set up <strong className="font-semibold text-white">Web Scraping</strong>, and maximize your <strong className="font-semibold text-white">Local SEO</strong>.
          </motion.p>
        </div>

        {/* Core Direct Contact Card & Information Grid - Premium Refined Aesthetic */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-4xl bg-slate-900/40 backdrop-blur-md border border-slate-900 rounded-[2rem] p-4 sm:p-5 shadow-2xl mb-12 relative overflow-hidden"
          id="hero-contact-card"
        >
          {/* Internal subtle background gradient flare */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/300 rounded-full blur-[80px] pointer-events-none opacity-5" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            
            {/* WhatsApp channel */}
            <a 
              href={`https://wa.me/${agencyContactInfo.whatsapp.replace('+', '')}?text=Hi%20Swift%20Automation!%20I'd%20like%20to%20discuss%20a%20project%20for%20my%20business.`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-between p-4.5 rounded-3xl bg-slate-900/40 border border-emerald-500/15 hover:border-emerald-500/40 hover:bg-emerald-950/10 transition-all duration-300 shadow-xl overflow-hidden cursor-pointer"
              id="hero-contact-whatsapp-link"
              style={{ willChange: "transform" }}
            >
              {/* Soft visual touch indicator */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all" />
              
              <div>
                <div className="flex items-center gap-1.5 mb-2.5">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:scale-105 transition-transform">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <span className="text-[9px] font-extrabold text-emerald-400 tracking-widest uppercase font-mono">WhatsApp Chat</span>
                </div>
                <h4 className="text-sm sm:text-base font-extrabold text-white tracking-tight leading-none">
                  +966 59 204 5088
                </h4>
                <p className="text-[10px] text-slate-400 mt-1.5 font-medium leading-normal">
                  Direct mobile connection & proposal desk
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-slate-900/80 flex items-center justify-between text-[10px] font-mono text-emerald-400 font-bold">
                <span>CHAT INSTANT</span>
                <ExternalLink className="h-2.5 w-2.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </a>

            {/* Email channel */}
            <a 
              href={`mailto:${agencyContactInfo.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-between p-4.5 rounded-3xl bg-slate-900/40 border border-indigo-500/15 hover:border-indigo-500/40 hover:bg-indigo-950/10 transition-all duration-300 shadow-xl overflow-hidden cursor-pointer"
              id="hero-contact-email-link"
              style={{ willChange: "transform" }}
            >
              {/* Soft visual touch indicator */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/10 rounded-full blur-xl group-hover:bg-indigo-500/20 transition-all" />
              
              <div>
                <div className="flex items-center gap-1.5 mb-2.5">
                  <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:scale-105 transition-transform">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span className="text-[9px] font-extrabold text-indigo-400 tracking-widest uppercase font-mono">Email Inquiry</span>
                </div>
                <h4 className="text-sm sm:text-base font-extrabold text-white tracking-tight leading-none break-all">
                  qayyumabdul84@yahoo.com
                </h4>
                <p className="text-[10px] text-slate-400 mt-1.5 font-medium leading-normal">
                  Detailed specifications & RFPs
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-slate-900/80 flex items-center justify-between text-[10px] font-mono text-indigo-400 font-bold">
                <span className="flex items-center gap-1 text-indigo-400">
                  OPEN EMAIL CLIENT <ExternalLink className="h-2.5 w-2.5" />
                </span>
              </div>
            </a>

            {/* Response speed badge */}
            <div className="relative flex flex-col justify-between p-4.5 rounded-3xl bg-slate-900/30 border border-amber-500/10 shadow-xl overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 rounded-full blur-xl" />
              
              <div>
                <div className="flex items-center gap-1.5 mb-2.5">
                  <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
                    <Clock className="h-4 w-4" />
                  </div>
                  <span className="text-[9px] font-extrabold text-amber-400 tracking-widest uppercase font-mono">Response Time</span>
                </div>
                <h4 className="text-sm sm:text-base font-extrabold text-white tracking-tight leading-none">
                  Under 15 Mins
                </h4>
                <p className="text-[10px] text-slate-400 mt-1.5 font-medium leading-normal">
                  Standard reply window on business days
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-slate-900/80 flex items-center justify-between text-[10px] font-mono text-slate-500 font-bold">
                <span>SERVICE SLA</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            </div>

            {/* Location badge */}
            <div className="relative flex flex-col justify-between p-4.5 rounded-3xl bg-slate-900/30 border border-rose-500/10 shadow-xl overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-rose-500/5 rounded-full blur-xl" />
              
              <div>
                <div className="flex items-center gap-1.5 mb-2.5">
                  <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span className="text-[9px] font-extrabold text-rose-400 tracking-widest uppercase font-mono">Territory</span>
                </div>
                <h4 className="text-sm sm:text-base font-extrabold text-white tracking-tight leading-none">
                  Riyadh, KSA
                </h4>
                <p className="text-[10px] text-slate-400 mt-1.5 font-medium leading-normal">
                  Local and global client dispatching
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-slate-900/80 flex items-center justify-between text-[10px] font-mono text-slate-500 font-bold">
                <span>TIMEZONE AST</span>
                <span className="text-[10px] text-rose-400 font-extrabold">UTC+3</span>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Hero Call To Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mb-12"
          id="hero-cta-buttons"
        >
          <a 
            href={`https://wa.me/${agencyContactInfo.whatsapp.replace('+', '')}?text=Hi%20Swift%20Automation!%20I%20saw%20your%20website%20and%20want%20to%20get%20a%20proposal.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/20 active:scale-95 transition-all text-base group"
            id="hero-primary-cta-whatsapp"
          >
            <MessageSquare className="h-5 w-5 fill-current" />
            Chat Live on WhatsApp
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <button
            onClick={() => scrollToSection('estimator')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 font-semibold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl transition-all text-base active:scale-95"
            id="hero-secondary-cta-estimator"
          >
            Build Project Proposal
          </button>
        </motion.div>

        {/* 5 core pillars tags */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full max-w-4xl"
          id="hero-service-badges"
        >
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-900 text-slate-400 text-xs sm:text-sm font-medium">
            <span className="flex items-center gap-1.5 text-indigo-400">
              <CheckCircle2 className="h-4 w-4 text-indigo-500" /> Custom App Development
            </span>
            <span className="text-slate-800">•</span>
            <span className="flex items-center gap-1.5 text-violet-400">
              <CheckCircle2 className="h-4 w-4 text-violet-500" /> Fast Web Platforms
            </span>
            <span className="text-slate-800">•</span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Workflow Automations
            </span>
            <span className="text-slate-800">•</span>
            <span className="flex items-center gap-1.5 text-cyan-400">
              <CheckCircle2 className="h-4 w-4 text-cyan-500" /> High-volume Web Scraping
            </span>
            <span className="text-slate-800">•</span>
            <span className="flex items-center gap-1.5 text-amber-400">
              <CheckCircle2 className="h-4 w-4 text-amber-500" /> Top-3 Local SEO
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
