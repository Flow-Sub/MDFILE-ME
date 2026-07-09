/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceDetails, Testimonial, FaqItem } from './types';

export const agencyContactInfo = {
  whatsapp: '+966592045088', // Pre-formatted international number
  whatsappFormatted: '+966 59 204 5088',
  email: 'qayyumabdul84@yahoo.com',
  phone: '+966 59 204 5088',
  address: 'Hamad Tower, 4th Floor, King Fahd Branch Road, Al Olaya, Riyadh 12584',
  hours: 'Sun - Thu, 9 AM - 6 PM AST',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://www.linkedin.com/in/abdulqayyummba?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    facebook: 'https://www.facebook.com/share/1JkswXy9Eg/',
    instagram: 'https://www.instagram.com/swiftautomates?igsh=ZHFsZ250M3duZXZy'
  }
};

export const SERVICES_DATA: ServiceDetails[] = [
  {
    id: 'web',
    title: 'High-Performance Web Development',
    shortDescription: 'Modern, sub-second loading websites crafted to turn casual visitors into high-paying clients.',
    description: 'First impressions matter. We build custom websites from scratch using next-generation tech like React and Tailwind. We skip bulky templates to deliver lightweight, blazing-fast, and secure sites that make your small business stand out from legacy competitors.',
    subServices: [
      'High-Conversion Landing Pages',
      'Modern Corporate Sites',
      'E-commerce Storefronts',
      'Client Portals & SaaS Dashboards'
    ],
    bulletPoints: [
      'Sub-second load speeds for maximum customer retention',
      'Mobile-first design optimized for phones, tablets, and desktops',
      'Integrated web analytics & lead tracking scripts',
      'Hand-crafted custom layouts (No generic WordPress bloat)'
    ],
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Next.js'],
    color: 'indigo'
  },
  {
    id: 'app',
    title: 'Custom Mobile App Development',
    shortDescription: 'Native-grade iOS & Android applications tailored for customer loyalty and internal operations.',
    description: 'Get closer to your users. We design and compile stunning cross-platform mobile apps. Whether you need a customer loyalty app, a localized booking system, or a custom internal tool for your field staff, we deliver offline-first mobile apps that feel fast and professional.',
    subServices: [
      'Cross-Platform iOS & Android Apps',
      'Customer Loyalty & Coupon Systems',
      'Booking & Scheduling Utilities',
      'Field Staff Task Trackers'
    ],
    bulletPoints: [
      'Single codebase efficiency to keep development costs lean',
      'Offline-capable storage for areas with poor connectivity',
      'Interactive push notifications to boost customer return rates',
      'Full App Store & Google Play launch management'
    ],
    tech: ['React Native', 'Expo', 'SQLite', 'Tailwind CSS', 'REST APIs'],
    color: 'violet'
  },
  {
    id: 'automation',
    title: 'Workflow Automation & Integrations',
    shortDescription: 'Scripted pipelines and CRM connections that eliminate manual spreadsheet entry and save hours daily.',
    description: 'Stop repeating boring tasks. We connect your software tools so they talk to each other automatically. We synchronize calendars, build automatic invoicing loops, dispatch instant lead alerts, and create custom dashboards so your staff can focus on high-value business operations.',
    subServices: [
      'CRM & Pipeline Integrations',
      'Automated Invoicing & Alerts',
      'Email Sequence Automation',
      'Custom Zapier & Make Workflows'
    ],
    bulletPoints: [
      'Eliminate manual data copying & spreadsheet errors',
      'Instant SMS/WhatsApp notifications for new inbound website leads',
      'Synchronized client directories across billing, sales, and marketing',
      'Saves small business teams an average of 15+ hours weekly'
    ],
    tech: ['Node.js', 'Zapier', 'Make.com', 'Stripe API', 'Twilio'],
    color: 'emerald'
  },
  {
    id: 'scraping',
    title: 'Web Scraping & Data Pipelines',
    shortDescription: 'Ethical, high-volume web data extraction to capture competitor pricing and build prospect lists.',
    description: 'Fuel your marketing and intelligence with structured data. We build custom extraction scrapers that scour directories, competitor stores, and market boards to compile lead databases. All delivered in pristine, automatically updated Excel sheets or database feeds.',
    subServices: [
      'Competitor Price Monitoring',
      'Local Directory Data Mining',
      'Real Estate & Lead Extraction',
      'Structured CSV/JSON Cloud Feeds'
    ],
    bulletPoints: [
      'Advanced evasion logic to bypass common IP blocks and CAPTCHAs',
      'Automatic scheduled runs (Daily, weekly, or real-time triggers)',
      'Data cleaning & normalization to remove duplicate records',
      '100% compliance with ethical web harvesting best practices'
    ],
    tech: ['Puppeteer', 'Playwright', 'Node.js', 'Dynamic Proxies', 'Cheerio'],
    color: 'cyan'
  },
  {
    id: 'seo',
    title: 'Local SEO & Speed Optimization',
    shortDescription: 'On-page SEO, technical audits, and Map Pack strategy to dominate search terms in your territory.',
    description: 'Ranks are earned, not bought. We optimize your website code, fix Search Console technical index blockages, and build high-quality local directories. We specialize in putting physical and service-based small businesses in the coveted Google Map Pack top 3.',
    subServices: [
      'Google Map Pack Optimization',
      'Core Web Vitals Technical Audits',
      'Local Keyword Targeting',
      'Semantic Structured Schema Setup'
    ],
    bulletPoints: [
      'Boost search impressions for high-value transactional queries',
      'Optimize web vitals scores for Google algorithm preference',
      'Strategic schema.org implementation for rich review stars in search',
      'Monthly search performance reporting with clear ROI metrics'
    ],
    tech: ['Google Search Console', 'Schema.org', 'Lighthouse', 'Screaming Frog', 'Ahrefs API'],
    color: 'amber'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    company: 'Jenkins Plumbing & HVAC',
    role: 'Co-Owner',
    rating: 5,
    feedback: 'They automated our job dispatching and built a blazing fast local booking site. Our phone rings twice as much, and we save 2 hours of billing paperwork every single evening!',
    servicesUsed: ['Web Development', 'Workflow Automation'],
    avatarText: 'SJ'
  },
  {
    id: 't2',
    name: 'Marcus Thorne',
    company: 'Thorne Real Estate Group',
    role: 'Principal Agent',
    rating: 5,
    feedback: 'We needed a daily scraper to monitor localized listing price drops across three major sites. The team built an elegant, automated scraper that streams leads directly into our Slack. Absolutely flawless work.',
    servicesUsed: ['Web Scraping', 'Workflow Automation'],
    avatarText: 'MT'
  },
  {
    id: 't3',
    name: 'Elena Rostova',
    company: 'Serafina Retail Boutique',
    role: 'Director of Marketing',
    rating: 5,
    feedback: 'Our old site was slow and loaded terribly on phones. The new React landing pages and Local SEO package got us to the top spot for local gift searches in Seattle within just 6 weeks.',
    servicesUsed: ['Web Development', 'Local SEO'],
    avatarText: 'ER'
  }
];

export const FAQS_DATA: FaqItem[] = [
  {
    id: 'f1',
    question: 'How do we get started and what is the process?',
    answer: 'We start with a quick 15-minute phone call or WhatsApp message exchange to understand your business goals. After that, we send you a clear, fixed-price PDF proposal detailing what we will build, how long it will take, and the exact cost. Once agreed, we create a private feedback link where you can watch us build your project week-by-week.',
    category: 'process'
  },
  {
    id: 'f2',
    question: 'How much do your services cost? Do you charge monthly retainer fees?',
    answer: 'We believe small businesses deserve transparent pricing. Most of our projects are fixed-cost one-time fees (e.g., $1,500 to $3,500 for high-performance websites or automation setups) so you know exactly what you are investing. We only charge monthly if you request active hosting, ongoing SEO optimization, or continuous web scraping pipelines.',
    category: 'pricing'
  },
  {
    id: 'f3',
    question: 'What is web scraping, and is it legal for my business to use?',
    answer: 'Web scraping is the automated extraction of public information from websites (like directory lists, competitor pricing, or real estate listings). It is 100% legal provided we extract publicly accessible data, respect terms of service, and do not crash the target servers. It is the fastest way for small businesses to build highly targeted B2B prospect databases.',
    category: 'services'
  },
  {
    id: 'f4',
    question: 'How long does a typical project take to go live?',
    answer: 'Speed is one of our unique value propositions. High-conversion landing pages, workflow automations, and scraping systems are usually ready for your feedback in 7-14 business days. Complex custom mobile apps or full database portals take between 4-6 weeks.',
    category: 'process'
  },
  {
    id: 'f5',
    question: 'Do you work with businesses outside the United States?',
    answer: 'Yes! We collaborate with small businesses and agency partners across the globe. Since we manage all communications through modern platforms like WhatsApp, email, and Google Meet, time zones are never an issue.',
    category: 'general'
  },
  {
    id: 'f6',
    question: 'Do we own the code and data once the project is finished?',
    answer: 'Absolutely. Unlike large agencies that lock you into proprietary platforms, we provide complete ownership of the source code, databases, scraping scripts, and automation recipes. Everything is transferred directly to your Google, GitHub, or server accounts upon project delivery.',
    category: 'general'
  }
];
