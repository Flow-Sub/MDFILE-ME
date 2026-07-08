/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ServiceType = 'app' | 'web' | 'automation' | 'scraping' | 'seo';

export interface ServiceDetails {
  id: ServiceType;
  title: string;
  description: string;
  shortDescription: string;
  subServices: string[];
  tech: string[];
  color: string; // Tailwind class color mapping (e.g. 'emerald', 'indigo')
  bulletPoints: string[];
}

export interface QuoteState {
  selectedServices: ServiceType[];
  businessSize: 'micro' | 'small' | 'medium';
  timeframe: 'rush' | 'standard' | 'flexible';
  goals: string;
  budget: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  rating: number;
  feedback: string;
  servicesUsed: string[];
  avatarText: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'services' | 'pricing' | 'process';
}
