/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QuoteState, ServiceType } from '../types';
import { SERVICES_DATA, agencyContactInfo } from '../data';
import { 
  Calculator, 
  CheckSquare, 
  Square, 
  Building2, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  FileText, 
  MessageSquare, 
  Mail 
} from 'lucide-react';

const SERVICE_BASE_PRICES: Record<ServiceType, { min: number; max: number; label: string }> = {
  web: { min: 1499, max: 2499, label: 'Web Platform' },
  app: { min: 2999, max: 5999, label: 'Custom App' },
  automation: { min: 999, max: 1999, label: 'Intelligent Automation' },
  scraping: { min: 799, max: 1499, label: 'Web Scraping Feed' },
  seo: { min: 899, max: 1599, label: 'Local SEO Engine' }
};

export default function InteractiveEstimator() {
  const [selectedServices, setSelectedServices] = useState<ServiceType[]>(['web']);
  const [businessSize, setBusinessSize] = useState<'micro' | 'small' | 'medium'>('micro');
  const [timeframe, setTimeframe] = useState<'rush' | 'standard' | 'flexible'>('standard');
  const [goals, setGoals] = useState('');

  const toggleService = (id: ServiceType) => {
    if (selectedServices.includes(id)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(s => s !== id));
      }
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  // Calculate pricing based on selections
  const calculations = useMemo(() => {
    let minTotal = 0;
    let maxTotal = 0;

    selectedServices.forEach(s => {
      minTotal += SERVICE_BASE_PRICES[s].min;
      maxTotal += SERVICE_BASE_PRICES[s].max;
    });

    // Apply multi-service discount (10% off for 2 services, 15% off for 3+ services)
    let discountPercent = 0;
    if (selectedServices.length === 2) discountPercent = 0.10;
    if (selectedServices.length >= 3) discountPercent = 0.15;

    minTotal = minTotal * (1 - discountPercent);
    maxTotal = maxTotal * (1 - discountPercent);

    // Apply multipliers based on scale (business size)
    const sizeMultiplier = {
      micro: 1.0,
      small: 1.25,
      medium: 1.5
    }[businessSize];

    minTotal *= sizeMultiplier;
    maxTotal *= sizeMultiplier;

    // Apply multipliers based on timeline urgency
    const timeframeMultiplier = {
      flexible: 0.9,
      standard: 1.0,
      rush: 1.3
    }[timeframe];

    minTotal *= timeframeMultiplier;
    maxTotal *= timeframeMultiplier;

    // Round to nearest 50
    const finalMin = Math.round(minTotal / 50) * 50;
    const finalMax = Math.round(maxTotal / 50) * 50;

    // Generate custom steps based on service selection
    const generatedRoadmap: { phase: string; title: string; duration: string; description: string }[] = [];
    let dayCounter = 0;

    if (selectedServices.includes('web')) {
      generatedRoadmap.push({
        phase: 'Phase 1',
        title: 'Custom Website Design & Interface build',
        duration: timeframe === 'rush' ? '3-4 Days' : '6-8 Days',
        description: 'Wireframe delivery, custom layout building, mobile responsiveness audit, and blazing-fast React asset code compilation.'
      });
      dayCounter += timeframe === 'rush' ? 4 : 7;
    }

    if (selectedServices.includes('app')) {
      generatedRoadmap.push({
        phase: generatedRoadmap.length > 0 ? `Phase ${generatedRoadmap.length + 1}` : 'Phase 1',
        title: 'Cross-Platform App Development & UI',
        duration: timeframe === 'rush' ? '10-14 Days' : '20-25 Days',
        description: 'Compiling React Native widgets, configuring local SQLite storage tables, and hooking up push notification endpoints.'
      });
      dayCounter += timeframe === 'rush' ? 12 : 22;
    }

    if (selectedServices.includes('automation')) {
      generatedRoadmap.push({
        phase: generatedRoadmap.length > 0 ? `Phase ${generatedRoadmap.length + 1}` : 'Phase 1',
        title: 'Intelligent Automations & CRM Syncs',
        duration: timeframe === 'rush' ? '2-3 Days' : '4-6 Days',
        description: 'Setting up API listeners, linking client forms to CRM boards, and scripting automated invoice triggers.'
      });
      dayCounter += timeframe === 'rush' ? 3 : 5;
    }

    if (selectedServices.includes('scraping')) {
      generatedRoadmap.push({
        phase: generatedRoadmap.length > 0 ? `Phase ${generatedRoadmap.length + 1}` : 'Phase 1',
        title: 'Bulletproof Scraping Engine Config',
        duration: timeframe === 'rush' ? '3 Days' : '5 Days',
        description: 'Scripting scraper logic with IP proxy rotation, anti-captcha checks, and delivering Google Drive direct exports.'
      });
      dayCounter += timeframe === 'rush' ? 3 : 5;
    }

    if (selectedServices.includes('seo')) {
      generatedRoadmap.push({
        phase: generatedRoadmap.length > 0 ? `Phase ${generatedRoadmap.length + 1}` : 'Phase 1',
        title: 'Local SEO schema.org & Core Web Vitals',
        duration: timeframe === 'rush' ? '2 Days' : '4 Days',
        description: 'Structuring geographical schema markup, submitting search console sitemaps, and completing performance compression audits.'
      });
      dayCounter += timeframe === 'rush' ? 2 : 4;
    }

    generatedRoadmap.push({
      phase: `Final Handover`,
      title: 'Complete Ownership Transfer & Launch',
      duration: '1-2 Days',
      description: 'Handing over Git repositories, credential configurations, giving training documentation, and pushing everything live.'
    });

    return {
      min: finalMin,
      max: finalMax,
      discounted: discountPercent > 0,
      discountPercentage: Math.round(discountPercent * 100),
      roadmap: generatedRoadmap,
      totalDays: dayCounter + 2
    };
  }, [selectedServices, businessSize, timeframe]);

  // Formats WhatsApp messages to send scope to devs
  const handleSendScopeWhatsApp = () => {
    const servicesList = selectedServices.map(s => SERVICE_BASE_PRICES[s].label).join(', ');
    const sizeLabel = { micro: 'Sole Proprietor / Freelancer', small: 'Small Team (< 25 staff)', medium: 'Established Business' }[businessSize];
    const timeLabel = { flexible: 'Flexible / Not Urgent', standard: 'Standard (7-14 Days)', rush: 'Rush (Priority/ASAP)' }[timeframe];
    
    const textMessage = `Hi ApexDigital team! I just ran your dynamic project builder.

*Here is my project scope:*
- *Services Needed:* ${servicesList}
- *Business Scale:* ${sizeLabel}
- *Timeline:* ${timeLabel}
- *My Business Goals:* ${goals || 'Not specified yet'}
- *Estimated Investment Range:* $${calculations.min.toLocaleString()} - $${calculations.max.toLocaleString()}

I'd like to lock in a free 15-minute consultation to review this. Let me know when you are available!`;

    const encodedText = encodeURIComponent(textMessage);
    window.open(`https://wa.me/${agencyContactInfo.whatsapp.replace('+', '')}?text=${encodedText}`, '_blank');
  };

  const handleSendScopeEmail = () => {
    const servicesList = selectedServices.map(s => SERVICE_BASE_PRICES[s].label).join(', ');
    const sizeLabel = { micro: 'Sole Proprietor', small: 'Small Team', medium: 'Established Business' }[businessSize];
    const timeLabel = { flexible: 'Flexible', standard: 'Standard', rush: 'Rush' }[timeframe];
    
    const subject = encodeURIComponent('Project Proposal Estimate Request - ApexDigital');
    const body = encodeURIComponent(`Hi ApexDigital team,

I configured this custom proposal scope on your website:

SERVICES: ${servicesList}
BUSINESS SCALE: ${sizeLabel}
TIME URGENCY: ${timeLabel}
GOALS: ${goals || 'Not specified'}

ESTIMATED RANGE: $${calculations.min.toLocaleString()} - $${calculations.max.toLocaleString()}

Please get in touch to discuss this scope further!`);

    window.open(`mailto:${agencyContactInfo.email}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section id="estimator" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      {/* Visual background element */}
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="estimator-section-header">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-950/40 px-3.5 py-1.5 rounded-full border border-indigo-900/50">
            Transparent Pricing
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-4 mb-6">
            Build Your Project{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">
              & Get Cost Range
            </span>
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg">
            No vague questionnaires or salesman callbacks. Toggle the services you need, select your timeframe, and see a real price estimate and week-by-week implementation roadmap instantly.
          </p>
        </div>

        {/* Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="estimator-workspace">
          
          {/* Left Panel: Scope Configuration Forms (8 Cols) */}
          <div className="col-span-1 lg:col-span-7 flex flex-col gap-6 bg-slate-900/20 backdrop-blur-sm border border-slate-900 rounded-2xl p-6 sm:p-8" id="estimator-config-panel">
            
            {/* Step 1: Services Selector */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-950 text-indigo-400 border border-indigo-900 text-xs font-mono font-bold">1</span>
                <h3 className="font-display text-base sm:text-lg font-bold text-white">Select Services Needed</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="estimator-services-checkboxes">
                {SERVICES_DATA.map((service) => {
                  const isChecked = selectedServices.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      onClick={() => toggleService(service.id)}
                      className={`flex items-start text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        isChecked 
                          ? 'bg-slate-900/80 border-indigo-500/50 shadow-md shadow-indigo-500/5' 
                          : 'bg-slate-900/20 border-slate-900 hover:border-slate-800'
                      }`}
                    >
                      <div className="mr-3 mt-0.5 text-indigo-400">
                        {isChecked ? (
                          <CheckSquare className="h-5 w-5 fill-indigo-950" />
                        ) : (
                          <Square className="h-5 w-5 text-slate-600" />
                        )}
                      </div>
                      <div>
                        <span className="block font-bold text-sm sm:text-base text-white leading-tight">
                          {service.title.split(' & ')[0].split(' Development')[0]}
                        </span>
                        <span className="block text-slate-400 text-xs mt-1 leading-snug">
                          {service.shortDescription.slice(0, 70)}...
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Business Size Selector */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-950 text-indigo-400 border border-indigo-900 text-xs font-mono font-bold">2</span>
                <h3 className="font-display text-base sm:text-lg font-bold text-white">Business Scale / Operations</h3>
              </div>

              <div className="grid grid-cols-3 gap-3" id="estimator-business-scale">
                {[
                  { id: 'micro', title: 'Sole Owner', sub: 'No-fuss setup' },
                  { id: 'small', title: 'Small Team', sub: '< 25 employees' },
                  { id: 'medium', title: 'Established', sub: 'Scale requirements' }
                ].map((size) => {
                  const isActive = businessSize === size.id;
                  return (
                    <button
                      key={size.id}
                      onClick={() => setBusinessSize(size.id as any)}
                      className={`flex flex-col items-center text-center p-3 sm:p-4 rounded-xl border transition-all cursor-pointer ${
                        isActive 
                          ? 'bg-slate-900 border-indigo-500/50' 
                          : 'bg-slate-900/20 border-slate-900 hover:border-slate-800'
                      }`}
                    >
                      <Building2 className={`h-5 w-5 mb-2 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                      <span className="block font-bold text-xs sm:text-sm text-white leading-tight">{size.title}</span>
                      <span className="block text-[9px] sm:text-xs text-slate-500 mt-1 leading-none">{size.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Urgent Timeframe */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-950 text-indigo-400 border border-indigo-900 text-xs font-mono font-bold">3</span>
                <h3 className="font-display text-base sm:text-lg font-bold text-white">Target Timeline</h3>
              </div>

              <div className="grid grid-cols-3 gap-3" id="estimator-timeframe">
                {[
                  { id: 'flexible', title: 'Flexible', sub: 'Budget saver' },
                  { id: 'standard', title: 'Standard', sub: '7-14 Days' },
                  { id: 'rush', title: 'Rush / Urgent', sub: 'ASAP launch' }
                ].map((time) => {
                  const isActive = timeframe === time.id;
                  return (
                    <button
                      key={time.id}
                      onClick={() => setTimeframe(time.id as any)}
                      className={`flex flex-col items-center text-center p-3 sm:p-4 rounded-xl border transition-all cursor-pointer ${
                        isActive 
                          ? 'bg-slate-900 border-indigo-500/50' 
                          : 'bg-slate-900/20 border-slate-900 hover:border-slate-800'
                      }`}
                    >
                      <Clock className={`h-5 w-5 mb-2 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                      <span className="block font-bold text-xs sm:text-sm text-white leading-tight">{time.title}</span>
                      <span className="block text-[9px] sm:text-xs text-slate-500 mt-1 leading-none">{time.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Description */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-950 text-indigo-400 border border-indigo-900 text-xs font-mono font-bold">4</span>
                <h3 className="font-display text-base sm:text-lg font-bold text-white">Briefly, what is your business goal?</h3>
              </div>
              <textarea
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder="Example: I run a commercial painting business and need an automation system to notify me when visitors submit a form on our new website, plus weekly local lead scrapers..."
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs sm:text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-colors resize-none"
                id="estimator-goals-input"
              />
            </div>

          </div>

          {/* Right Panel: Cost Range & Built Roadmap Receipt (5 Cols) */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-between bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-2xl p-6 sm:p-8 relative overflow-hidden" id="estimator-receipt-panel">
            
            {/* Top border ambient gradient line */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-indigo-500 to-emerald-400" />
            
            <div>
              {/* Cost Range display */}
              <div className="text-center pb-6 border-b border-slate-800">
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block mb-2">
                  Estimated Investment Bracket
                </span>
                
                <div className="flex items-baseline justify-center gap-1.5 text-white">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
                    ${calculations.min.toLocaleString()}
                  </span>
                  <span className="text-slate-500 text-lg sm:text-xl font-medium">-</span>
                  <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
                    ${calculations.max.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-center gap-2 mt-3">
                  {calculations.discounted && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-emerald-950/50 border border-emerald-900 text-emerald-400 font-mono text-[10px] font-bold uppercase">
                      <Sparkles className="h-3 w-3" /> Multi-Service Discount: {calculations.discountPercentage}% Off
                    </span>
                  )}
                </div>
              </div>

              {/* Dynamic Roadmap Generation summary */}
              <div className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <FileText className="h-3.5 w-3.5 text-indigo-400" /> Estimated Timeline: ~{calculations.totalDays} Days
                  </span>
                  <span className="text-xs text-indigo-400 font-bold font-mono">Custom Roadmap</span>
                </div>

                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1 select-none custom-scrollbar" id="estimator-roadmap-timeline">
                  {calculations.roadmap.map((step, idx) => (
                    <div key={idx} className="flex gap-3 relative group">
                      {/* Timeline bar element */}
                      {idx < calculations.roadmap.length - 1 && (
                        <div className="absolute top-5 bottom-0 left-[9px] w-[1px] bg-slate-800" />
                      )}
                      
                      {/* Circle node */}
                      <div className="h-5 w-5 rounded-full bg-slate-900 border border-indigo-500/40 flex items-center justify-center shrink-0 text-[10px] font-mono font-bold text-indigo-400 group-hover:border-indigo-400 transition-colors mt-0.5">
                        {idx === calculations.roadmap.length - 1 ? '✓' : idx + 1}
                      </div>

                      {/* Step description */}
                      <div className="flex flex-col">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">
                            {step.title}
                          </span>
                          <span className="font-mono text-[9px] text-slate-500 shrink-0">
                            {step.duration}
                          </span>
                        </div>
                        <span className="text-[10px] sm:text-xs text-slate-400 mt-1 leading-snug">
                          {step.description}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Form CTAs */}
            <div className="pt-6 border-t border-slate-800 flex flex-col gap-3 mt-6">
              
              {/* WhatsApp direct CTA */}
              <button
                onClick={handleSendScopeWhatsApp}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 font-semibold text-sm text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-lg shadow-emerald-600/10 active:scale-95 transition-all cursor-pointer"
                id="estimator-submit-whatsapp"
              >
                <MessageSquare className="h-4 w-4 fill-current" />
                Submit Scope via WhatsApp
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              {/* Email direct CTA */}
              <button
                onClick={handleSendScopeEmail}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 font-semibold text-xs text-slate-300 hover:text-white bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-xl active:scale-95 transition-all cursor-pointer"
                id="estimator-submit-email"
              >
                <Mail className="h-4 w-4" />
                Request PDF Invoice / Email Pitch
              </button>

              <span className="text-[9px] text-slate-500 text-center font-mono mt-1">
                ✓ Non-binding • No credit card required • We reply in 15 mins
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
