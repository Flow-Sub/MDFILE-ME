/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SERVICES_DATA, agencyContactInfo } from '../data';
import { ServiceType } from '../types';
import { 
  Code, 
  Smartphone, 
  Cpu, 
  Database, 
  TrendingUp, 
  ArrowRight, 
  Check, 
  Layers 
} from 'lucide-react';

const iconMap: Record<ServiceType, any> = {
  web: Code,
  app: Smartphone,
  automation: Cpu,
  scraping: Database,
  seo: TrendingUp
};

const bgColors: Record<ServiceType, string> = {
  web: 'group-hover:border-indigo-500/50 hover:shadow-indigo-500/5',
  app: 'group-hover:border-violet-500/50 hover:shadow-violet-500/5',
  automation: 'group-hover:border-emerald-500/50 hover:shadow-emerald-500/5',
  scraping: 'group-hover:border-cyan-500/50 hover:shadow-cyan-500/5',
  seo: 'group-hover:border-amber-500/50 hover:shadow-amber-500/5'
};

const textColors: Record<ServiceType, string> = {
  web: 'text-indigo-400',
  app: 'text-violet-400',
  automation: 'text-emerald-400',
  scraping: 'text-cyan-400',
  seo: 'text-amber-400'
};

const badgeColors: Record<ServiceType, string> = {
  web: 'bg-indigo-950/40 text-indigo-300 border-indigo-900/50',
  app: 'bg-violet-950/40 text-violet-300 border-violet-900/50',
  automation: 'bg-emerald-950/40 text-emerald-300 border-emerald-900/50',
  scraping: 'bg-cyan-950/40 text-cyan-300 border-cyan-900/50',
  seo: 'bg-amber-950/40 text-amber-300 border-amber-900/50'
};

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceType>('web');

  const activeService = SERVICES_DATA.find(s => s.id === selectedService) || SERVICES_DATA[0];
  const ActiveIcon = iconMap[activeService.id];

  const handleServiceContact = (serviceTitle: string) => {
    const text = encodeURIComponent(`Hi ApexDigital! I'd like to get a quote/discuss your "${serviceTitle}" service for my business.`);
    window.open(`https://wa.me/${agencyContactInfo.whatsapp.replace('+', '')}?text=${text}`, '_blank');
  };

  return (
    <section id="services" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      {/* Absolute ambient lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="services-section-header">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-950/40 px-3.5 py-1.5 rounded-full border border-indigo-900/50">
            What We Do Best
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-4 mb-6">
            Engineered Services to{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">
              Automate & Scale
            </span>
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg">
            We don't offer generic templates or buzzword theories. We build custom software, web platforms, scraping pipelines, and local visibility systems focused purely on small business cashflow.
          </p>
        </div>

        {/* Desktop Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Quick-Selector Sidebar Buttons */}
          <div className="col-span-1 lg:col-span-4 flex flex-col gap-3" id="services-selector-sidebar">
            <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest px-3 mb-1">
              Select A Service
            </span>
            {SERVICES_DATA.map((service) => {
              const IconComponent = iconMap[service.id];
              const isSelected = selectedService === service.id;
              
              return (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service.id)}
                  className={`w-full flex items-center justify-between text-left p-4 rounded-xl border transition-all duration-300 ${
                    isSelected 
                      ? 'bg-slate-900 border-slate-700 shadow-md shadow-slate-950/40 pl-6' 
                      : 'bg-slate-900/30 border-slate-900 hover:bg-slate-900/60 hover:border-slate-800'
                  }`}
                  id={`service-sidebar-btn-${service.id}`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`p-2 rounded-lg transition-colors ${
                      isSelected ? 'bg-slate-800' : 'bg-slate-900'
                    }`}>
                      <IconComponent className={`h-5 w-5 ${
                        isSelected ? textColors[service.id] : 'text-slate-400'
                      }`} />
                    </div>
                    <span className={`font-semibold text-sm sm:text-base ${
                      isSelected ? 'text-white' : 'text-slate-400'
                    }`}>
                      {service.title.split(' & ')[0].split(' Development')[0]}
                    </span>
                  </div>
                  <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${
                    isSelected ? 'translate-x-0 text-indigo-400' : '-translate-x-2 opacity-0'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Service Panel View */}
          <div className="col-span-1 lg:col-span-8" id="services-detail-pane">
            <motion.div
              key={selectedService}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
            >
              {/* Dynamic light indicator in pane */}
              <div className={`absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r ${
                selectedService === 'web' ? 'from-indigo-500 to-sky-500' :
                selectedService === 'app' ? 'from-violet-500 to-pink-500' :
                selectedService === 'automation' ? 'from-emerald-500 to-teal-500' :
                selectedService === 'scraping' ? 'from-cyan-500 to-indigo-500' :
                'from-amber-500 to-rose-500'
              }`} />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                    <ActiveIcon className={`h-6 w-6 ${textColors[activeService.id]}`} />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {activeService.title}
                  </h3>
                </div>
                <div className={`self-start sm:self-center px-3 py-1 text-xs font-mono font-semibold rounded-full border ${badgeColors[activeService.id]}`}>
                  ✓ Small Biz Approved
                </div>
              </div>

              <p className="font-sans text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                {activeService.description}
              </p>

              {/* Sub-services Grid */}
              <div className="mb-8">
                <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest block mb-3.5">
                  Core Deliverables
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeService.subServices.map((sub, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-950/60 border border-slate-900 text-slate-300 text-xs sm:text-sm"
                    >
                      <Layers className={`h-4 w-4 ${textColors[activeService.id]} shrink-0`} />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Unique Benefits Bullet list */}
              <div className="mb-8">
                <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest block mb-3.5">
                  Performance Guarantee
                </span>
                <ul className="flex flex-col gap-2.5">
                  {activeService.bulletPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-slate-300 text-xs sm:text-sm">
                      <div className={`mt-0.5 p-0.5 rounded-full ${
                        activeService.id === 'web' ? 'bg-indigo-950 text-indigo-400' :
                        activeService.id === 'app' ? 'bg-violet-950 text-violet-400' :
                        activeService.id === 'automation' ? 'bg-emerald-950 text-emerald-400' :
                        activeService.id === 'scraping' ? 'bg-cyan-950 text-cyan-400' :
                        'bg-amber-950 text-amber-400'
                      }`}>
                        <Check className="h-3 w-3" />
                      </div>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech stack highlights */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-slate-800">
                <div>
                  <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block mb-2">
                    Primary Tech Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeService.tech.map((t, idx) => (
                      <span 
                        key={idx}
                        className="px-2.5 py-1 rounded bg-slate-950 text-slate-400 text-[10px] sm:text-xs font-mono border border-slate-900"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleServiceContact(activeService.title)}
                  className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 font-semibold text-xs text-slate-950 rounded-xl transition-all active:scale-95 cursor-pointer ${
                    activeService.id === 'web' ? 'bg-indigo-400 hover:bg-indigo-300' :
                    activeService.id === 'app' ? 'bg-violet-400 hover:bg-violet-300' :
                    activeService.id === 'automation' ? 'bg-emerald-400 hover:bg-emerald-300' :
                    activeService.id === 'scraping' ? 'bg-cyan-400 hover:bg-cyan-300' :
                    'bg-amber-400 hover:bg-amber-300'
                  }`}
                  id={`service-pane-cta-whatsapp`}
                >
                  Discuss Custom Setup
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
