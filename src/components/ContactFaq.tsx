/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS, FAQS_DATA, agencyContactInfo } from '../data';
import { 
  ChevronDown, 
  MessageSquare, 
  Star, 
  UserCheck, 
  Send, 
  ArrowRight,
  Sparkles,
  HelpCircle,
  Clock,
  Phone
} from 'lucide-react';

export default function ContactFaq() {
  const [activeFaq, setActiveFaq] = useState<string | null>('f1');
  const [faqCategory, setFaqCategory] = useState<'all' | 'services' | 'pricing' | 'process'>('all');
  
  // Testimonial selector
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Form contact state
  const [clientName, setClientName] = useState('');
  const [clientBusiness, setClientBusiness] = useState('');
  const [clientGoal, setClientGoal] = useState('');

  const filteredFaqs = FAQS_DATA.filter(faq => {
    if (faqCategory === 'all') return true;
    return faq.category === faqCategory;
  });

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleFastSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) return;

    const message = `Hi Swift Automation! My name is ${clientName} ${clientBusiness ? `from ${clientBusiness}` : ''}.
I'd like to talk about custom setups. Here are my main goals:
${clientGoal || 'Discussing custom digital growth'}`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${agencyContactInfo.whatsapp.replace('+', '')}?text=${encoded}`, '_blank');
  };

  return (
    <section id="faq" className="py-24 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
      {/* Background lights */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Testimonials Slider (Section 5 Part A) */}
        <div id="testimonials" className="mb-24 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/40 px-3.5 py-1.5 rounded-full border border-emerald-900/50">
              In The Wild
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-4 mb-4">
              Real Small Businesses.{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-indigo-400 bg-clip-text text-transparent">
                Real Growth.
              </span>
            </h2>
            <p className="font-sans text-slate-400 text-sm sm:text-base">
              We focus on building functional systems that directly impact operational speed and customer volume.
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative px-4" id="testimonials-slider">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-900/40 backdrop-blur-md border border-slate-800 p-6 sm:p-10 rounded-2xl relative shadow-2xl"
              >
                {/* Large quote marks accent */}
                <div className="absolute top-4 right-8 font-serif text-8xl text-slate-800 select-none leading-none pointer-events-none opacity-40">
                  “
                </div>

                <div className="flex flex-col gap-6">
                  {/* Rating stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Feedback body */}
                  <p className="font-sans text-white text-base sm:text-lg italic leading-relaxed font-light">
                    "{TESTIMONIALS[activeTestimonial].feedback}"
                  </p>

                  <div className="flex items-center justify-between gap-4 pt-6 border-t border-slate-800">
                    <div className="flex items-center gap-3.5">
                      {/* Avatar initials */}
                      <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-tr from-indigo-600 to-emerald-500 p-[1px]">
                        <div className="h-full w-full rounded-[11px] bg-slate-900 flex items-center justify-center font-display font-bold text-white text-sm">
                          {TESTIMONIALS[activeTestimonial].avatarText}
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-display text-sm sm:text-base font-bold text-white">
                          {TESTIMONIALS[activeTestimonial].name}
                        </span>
                        <span className="text-slate-400 text-xs font-mono">
                          {TESTIMONIALS[activeTestimonial].role}, <span className="text-indigo-400">{TESTIMONIALS[activeTestimonial].company}</span>
                        </span>
                      </div>
                    </div>

                    <div className="hidden sm:flex flex-wrap gap-1.5 justify-end max-w-xs">
                      {TESTIMONIALS[activeTestimonial].servicesUsed.map((serv, index) => (
                        <span 
                          key={index}
                          className="px-2.5 py-0.5 rounded bg-slate-950 border border-slate-900 text-slate-400 text-[10px] font-mono uppercase"
                        >
                          ✓ {serv}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation arrows */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <button 
                onClick={prevTestimonial}
                className="h-10 w-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors active:scale-95"
              >
                ←
              </button>
              <div className="flex items-center gap-1.5">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeTestimonial === i ? 'w-6 bg-indigo-500' : 'w-1.5 bg-slate-800'
                    }`}
                  />
                ))}
              </div>
              <button 
                onClick={nextTestimonial}
                className="h-10 w-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors active:scale-95"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Dual Grid: FAQ Accordion (Left) & Direct Fast-Contact Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="faq-and-direct-contact">
          
          {/* FAQ Accordion Side (7 cols) */}
          <div className="lg:col-span-7" id="faq-accordion-panel">
            <div className="flex items-center gap-2 mb-6">
              <HelpCircle className="h-5 w-5 text-indigo-400" />
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">Frequently Asked Questions</h3>
            </div>

            {/* FAQ Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { id: 'all', label: 'All FAQs' },
                { id: 'process', label: 'Our Process' },
                { id: 'pricing', label: 'Pricing & Code Ownership' },
                { id: 'services', label: 'Our Services' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFaqCategory(cat.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors border ${
                    faqCategory === cat.id 
                      ? 'bg-indigo-950/40 border-indigo-500/50 text-indigo-300' 
                      : 'bg-slate-900/40 border-slate-900 text-slate-400 hover:bg-slate-900/60'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* FAQ Accordions list */}
            <div className="space-y-3">
              {filteredFaqs.map((faq) => {
                const isOpen = activeFaq === faq.id;
                return (
                  <div 
                    key={faq.id}
                    className="bg-slate-900/30 border border-slate-900 hover:border-slate-800/80 rounded-xl overflow-hidden transition-all duration-300"
                    id={`faq-accordion-item-${faq.id}`}
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                      className="w-full flex items-center justify-between text-left p-4 sm:p-5 text-slate-200 hover:text-white"
                    >
                      <span className="font-semibold text-sm sm:text-base pr-4">{faq.question}</span>
                      <ChevronDown className={`h-4.5 w-4.5 text-slate-500 transition-transform duration-300 shrink-0 ${
                        isOpen ? 'rotate-180 text-indigo-400' : ''
                      }`} />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-4 pb-5 sm:px-5 text-slate-400 text-xs sm:text-sm leading-relaxed border-t border-slate-950 pt-3">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Fast Contact Card (5 cols) */}
          <div className="lg:col-span-5" id="direct-contact-channel-card">
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 relative shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-emerald-400" />
                <h3 className="font-display text-lg sm:text-xl font-bold text-white">Fast-Track Consultation</h3>
              </div>
              <p className="font-sans text-slate-400 text-xs sm:text-sm mb-6 leading-relaxed">
                Prefer custom, straightforward terms? Let us know what you're trying to solve. Submitting this form will automatically generate and load a WhatsApp messenger chat with your pre-filled details.
              </p>

              <form onSubmit={handleFastSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="E.g., Sarah Jenkins"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-700 focus:outline-none focus:border-emerald-500/50 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1.5">
                    Company Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={clientBusiness}
                    onChange={(e) => setClientBusiness(e.target.value)}
                    placeholder="E.g., Jenkins Plumbing HVAC"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-700 focus:outline-none focus:border-emerald-500/50 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1.5">
                    Briefly describe what you need *
                  </label>
                  <textarea
                    required
                    value={clientGoal}
                    onChange={(e) => setClientGoal(e.target.value)}
                    placeholder="E.g., I need a high-conversion landing page and automation of client booking forms."
                    rows={3}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs sm:text-sm text-white placeholder-slate-700 focus:outline-none focus:border-emerald-500/50 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 rounded-xl shadow-lg active:scale-95 transition-all cursor-pointer"
                  id="direct-fast-submit-btn"
                >
                  <MessageSquare className="h-4.5 w-4.5 fill-current" />
                  Initiate WhatsApp Chat
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              {/* Direct Voice Channel Footer info */}
              <div className="flex items-center justify-between gap-4 mt-6 pt-5 border-t border-slate-800 text-slate-500 font-mono text-[9px] sm:text-[10px]">
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-amber-500" />
                  <span>Avg reply: ~15m</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-indigo-400 font-bold" />
                  <span>Call direct: </span>
                  <a 
                    href={`tel:${agencyContactInfo.phone.replace(/\s+/g, '')}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-indigo-400 hover:underline hover:text-indigo-300 font-semibold transition-colors"
                  >
                    {agencyContactInfo.phone}
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
