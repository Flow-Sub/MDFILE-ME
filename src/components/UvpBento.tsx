/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, DollarSign, RefreshCw, Key, MessageSquare } from 'lucide-react';

export default function UvpBento() {
  const uvps = [
    {
      icon: DollarSign,
      iconColor: 'text-emerald-400 bg-emerald-950/40 border-emerald-900',
      title: 'Fixed, No-BS Pricing',
      description: 'Bloated agencies hide costs behind billable hours and vague Retainers. We quote a fixed, guaranteed price up-front. You pay exactly what you expect.',
      gridClass: 'md:col-span-1 lg:col-span-4'
    },
    {
      icon: Zap,
      iconColor: 'text-indigo-400 bg-indigo-950/40 border-indigo-900',
      title: '7 to 14-Day Rapid Delivery',
      description: 'We build with high-efficiency frameworks so your landing pages, automations, and data scrapers are ready for feedback in under two weeks.',
      gridClass: 'md:col-span-1 lg:col-span-4'
    },
    {
      icon: MessageSquare,
      iconColor: 'text-violet-400 bg-violet-950/40 border-violet-900',
      title: 'Direct Dev WhatsApp Access',
      description: 'Skip the generic email tickets and clueless sales agents. Chat directly with the actual programmer building your features in a dedicated WhatsApp loop.',
      gridClass: 'md:col-span-1 lg:col-span-4'
    },
    {
      icon: Key,
      iconColor: 'text-cyan-400 bg-cyan-950/40 border-cyan-900',
      title: '100% Code & Asset Ownership',
      description: 'No vendor lock-ins or proprietary hosting hostage scenarios. Once we launch your platform, 100% of the code, scripts, databases, and APIs belong completely to you.',
      gridClass: 'md:col-span-1 lg:col-span-6'
    },
    {
      icon: ShieldCheck,
      iconColor: 'text-amber-400 bg-amber-950/40 border-amber-900',
      title: 'Enterprise-Grade Modern Stack',
      description: 'We do not build slow, fragile WordPress templates. Your systems are hand-coded using blazing-fast React, robust Python pipelines, and clean cloud infrastructure.',
      gridClass: 'md:col-span-1 lg:col-span-6'
    }
  ];

  return (
    <section id="value-prop" className="py-24 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
      {/* Background soft lighting */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="uvp-section-header">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/40 px-3.5 py-1.5 rounded-full border border-emerald-900/50">
            Why Small Businesses Hire Us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-4 mb-6">
            We solve the headaches of{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-indigo-400 bg-clip-text text-transparent">
              Traditional Agencies
            </span>
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg">
            Traditional agencies are slow, expensive, and hide behind tech jargon. We deliver speed, direct WhatsApp communication, clean code, and transparent fixed estimates.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6" id="uvp-bento-grid">
          {uvps.map((uvp, index) => {
            const IconComponent = uvp.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group bg-slate-900/30 hover:bg-slate-900/50 backdrop-blur-sm border border-slate-900 hover:border-slate-800 rounded-2xl p-6 sm:p-8 transition-all duration-300 ${uvp.gridClass}`}
                id={`uvp-card-${index}`}
              >
                <div className="flex flex-col h-full justify-between">
                  <div>
                    {/* Icon element */}
                    <div className={`inline-flex items-center justify-center p-3 rounded-xl border mb-6 transition-all group-hover:scale-110 ${uvp.iconColor}`}>
                      <IconComponent className="h-5 w-5" />
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-3">
                      {uvp.title}
                    </h3>
                    
                    <p className="font-sans text-slate-400 text-xs sm:text-sm leading-relaxed">
                      {uvp.description}
                    </p>
                  </div>

                  {/* Aesthetic grid accent (bottom of each box) */}
                  <div className="h-1 w-12 rounded-full bg-slate-800 mt-6 group-hover:w-20 group-hover:bg-gradient-to-r group-hover:from-emerald-400 group-hover:to-indigo-500 transition-all duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
