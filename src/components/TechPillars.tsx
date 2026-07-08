/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Globe, 
  Smartphone, 
  Cpu, 
  Bot, 
  Mic, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface PillarItem {
  id: string;
  label: string;
  subText: string;
  icon: any;
  colorClass: string;
  glowClass: string;
}

const PILLARS_DATA: PillarItem[] = [
  {
    id: 'seo',
    label: 'SEO',
    subText: 'Local Search Dominance',
    icon: TrendingUp,
    colorClass: 'text-amber-400 border-amber-900/35 bg-amber-950/10',
    glowClass: 'group-hover:shadow-amber-500/10'
  },
  {
    id: 'web',
    label: 'WEB',
    subText: 'Blazing Fast React Apps',
    icon: Globe,
    colorClass: 'text-indigo-400 border-indigo-900/35 bg-indigo-950/10',
    glowClass: 'group-hover:shadow-indigo-500/10'
  },
  {
    id: 'app',
    label: 'APP',
    subText: 'iOS & Android Systems',
    icon: Smartphone,
    colorClass: 'text-violet-400 border-violet-900/35 bg-violet-950/10',
    glowClass: 'group-hover:shadow-violet-500/10'
  },
  {
    id: 'automation',
    label: 'AUTOMATION',
    subText: 'Zero-Effort CRM Pipelines',
    icon: Cpu,
    colorClass: 'text-emerald-400 border-emerald-900/35 bg-emerald-950/10',
    glowClass: 'group-hover:shadow-emerald-500/10'
  },
  {
    id: 'ai-agents',
    label: 'AI AGENTS',
    subText: 'Intelligent LLM Assistants',
    icon: Bot,
    colorClass: 'text-cyan-400 border-cyan-900/35 bg-cyan-950/10',
    glowClass: 'group-hover:shadow-cyan-500/10'
  },
  {
    id: 'voice-agents',
    label: 'VOICE AGENTS',
    subText: 'Automated Phone Systems',
    icon: Mic,
    colorClass: 'text-rose-400 border-rose-900/35 bg-rose-950/10',
    glowClass: 'group-hover:shadow-rose-500/10'
  }
];

export default function TechPillars() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Duplicate items to ensure a seamless infinite marquee loop
  const marqueeItems = [...PILLARS_DATA, ...PILLARS_DATA, ...PILLARS_DATA];

  return (
    <section className="py-20 bg-slate-950 border-t border-slate-900/80 relative overflow-hidden" id="pillars">
      {/* Background Soft Interactive Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Infinite Horizontal Marquee Track (Optimized and Smooth) */}
      <div className="w-full overflow-hidden py-4 bg-slate-950/60 border-b border-slate-900 mb-16 relative" id="pillars-marquee-container">
        {/* Soft edge masks to fade the scrolling items at the bounds */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />
        
        <motion.div 
          className="flex gap-8 whitespace-nowrap min-w-full w-max py-2"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{
            ease: "linear",
            duration: 20,
            repeat: Infinity
          }}
          style={{ willChange: "transform" }}
        >
          {marqueeItems.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={`${pillar.id}-marquee-${i}`} 
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-slate-900/40 border border-slate-900 hover:border-slate-800 transition-all cursor-pointer group"
                onClick={() => scrollToSection(`pillar-card-${pillar.id}`)}
              >
                <div className={`p-1.5 rounded-lg border ${pillar.colorClass} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-4 w-4" />
                </div>
                <span className="font-display font-extrabold text-xs sm:text-sm tracking-wider text-slate-300 group-hover:text-white transition-colors">
                  {pillar.label}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-indigo-500 transition-colors" />
              </div>
            );
          })}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="pillars-header">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 mb-4">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
            <span className="font-mono text-[10px] font-bold text-slate-300 uppercase tracking-widest">
              Accelerated Competence
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Six Pillars of{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
              High-Velocity Scale
            </span>
          </h2>
          <p className="font-sans text-slate-400 text-sm sm:text-base leading-relaxed">
            We deliver highly specialized digital infrastructure engineered specifically to increase profitability, remove redundant staff hours, and capture local target keywords.
          </p>
        </div>

        {/* 6 Grid items with optimized staggered left/right sliding entry animation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="pillars-grid">
          {PILLARS_DATA.map((pillar, index) => {
            const IconComponent = pillar.icon;
            
            // Alternating sliding direction for dynamic polished entrance
            const initialX = index % 3 === 0 ? -40 : index % 3 === 2 ? 40 : 0;
            const initialY = index % 3 === 1 ? 30 : 20;

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, x: initialX, y: initialY }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ 
                  duration: 0.7, 
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1] // Hardware optimized custom bezier
                }}
                className={`group bg-slate-900/20 hover:bg-slate-900/40 border border-slate-900 hover:border-slate-800 rounded-2xl p-6 sm:p-8 transition-all duration-300 shadow-lg ${pillar.glowClass}`}
                id={`pillar-card-${pillar.id}`}
                style={{ willChange: "transform, opacity" }}
              >
                <div className="flex items-start gap-4">
                  {/* Premium Tech Icon Frame */}
                  <div className={`p-3 rounded-xl border shrink-0 transition-transform duration-300 group-hover:scale-110 ${pillar.colorClass}`}>
                    <IconComponent className="h-6 w-6" />
                  </div>

                  <div className="flex flex-col">
                    <span className="font-display text-xl font-extrabold tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-colors">
                      {pillar.label}
                    </span>
                    <span className="font-sans text-slate-400 text-xs sm:text-sm mt-1">
                      {pillar.subText}
                    </span>
                  </div>
                </div>

                {/* Micro interface link accent */}
                <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-900/60 text-slate-500 group-hover:text-slate-300 transition-colors text-xs font-mono">
                  <span>Explore Capabilities</span>
                  <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom micro bar linking to the estimator */}
        <div className="mt-12 text-center">
          <button 
            onClick={() => scrollToSection('estimator')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-400 hover:text-white font-semibold transition-colors group cursor-pointer"
          >
            <span>Click to configure your custom requirements</span>
            <ArrowRight className="h-4 w-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
