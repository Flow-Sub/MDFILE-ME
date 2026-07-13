/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { agencyContactInfo } from '../data';
import { Zap, MessageSquare, Mail, MapPin, Globe, Github, Linkedin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 text-slate-400 relative">
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12 mb-12">
          
          {/* Column 1: Brand & UVP (4 Cols) */}
          <div className="lg:col-span-4" id="footer-brand-column">
            <div 
              onClick={() => scrollToSection('hero')} 
              className="flex items-center cursor-pointer group mb-4"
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

            <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
              Swift Automate is a digital agency that helps small businesses grow. We build custom automation tools, websites, mobile apps, and help you get found on Google (SEO). Our special chatbot Delyt answers customers on WhatsApp and Instagram
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a 
                href={agencyContactInfo.socials.github} 
                target="_blank" 
                rel="noreferrer" 
                className="h-9 w-9 flex items-center justify-center rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-all"
                title="GitHub"
              >
                <Github className="h-4.5 w-4.5" />
              </a>
              <a 
                href={agencyContactInfo.socials.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                className="h-9 w-9 flex items-center justify-center rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-all"
                title="LinkedIn"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>
              <a 
                href={agencyContactInfo.socials.facebook} 
                target="_blank" 
                rel="noreferrer" 
                className="h-9 w-9 flex items-center justify-center rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-all"
                title="Facebook"
              >
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a 
                href={agencyContactInfo.socials.instagram} 
                target="_blank" 
                rel="noreferrer" 
                className="h-9 w-9 flex items-center justify-center rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-all"
                title="Instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation (2 Cols) */}
          <div className="lg:col-span-2" id="footer-navigation-column">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-widest mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {[
                { name: 'Services Catalog', target: 'services' },
                { name: 'Value Proposition', target: 'value-prop' },
                { name: 'Cost Estimator', target: 'estimator' },
                { name: 'Client Testimonials', target: 'testimonials' },
                { name: 'Frequently Asked', target: 'faq' }
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => scrollToSection(link.target)}
                    className="text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (3 Cols) */}
          <div className="lg:col-span-3" id="footer-services-column">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-widest mb-4">
              Solutions We Build
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => scrollToSection('services')} className="text-slate-400 hover:text-emerald-400 transition-colors text-left">
                  Custom iOS & Android Apps
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="text-slate-400 hover:text-indigo-400 transition-colors text-left">
                  High-Conversion Web Apps
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="text-slate-400 hover:text-emerald-400 transition-colors text-left">
                  Zapier/Make CRM Automations
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="text-slate-400 hover:text-cyan-400 transition-colors text-left">
                  High-volume Web Scraping
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="text-slate-400 hover:text-amber-400 transition-colors text-left">
                  Local Google Map Pack SEO
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Coordinates (3 Cols) */}
          <div className="lg:col-span-3 text-xs sm:text-sm" id="footer-contact-column">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-widest mb-4">
              Direct Channels
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MessageSquare className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                <a 
                  href={`https://wa.me/${agencyContactInfo.whatsapp.replace('+', '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors break-all font-mono"
                >
                  {agencyContactInfo.whatsappFormatted}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4.5 w-4.5 text-indigo-400 shrink-0 mt-0.5" />
                <a 
                  href={`mailto:${agencyContactInfo.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors break-all"
                >
                  {agencyContactInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="h-4.5 w-4.5 text-rose-400 shrink-0 mt-0.5" />
                <span>{agencyContactInfo.address}</span>
              </li>
              <li className="flex items-start gap-2.5 text-slate-500">
                <Globe className="h-4.5 w-4.5 shrink-0" />
                <span>Active hours: {agencyContactInfo.hours}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copy and Legal */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-slate-900 text-[11px] font-mono">
          <span>
            © {currentYear} Swift Automation. All rights reserved. Hand-crafted for small business growth.
          </span>
          <div className="flex items-center gap-4 text-slate-500">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Code Transfer Agreement</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
