export type Lang = 'id' | 'en';

export type DomainId =
  | 'website'
  | 'mobile'
  | 'ai'
  | 'business'
  | 'network'
  | 'server'
  | 'iot'
  | 'custom';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface HeroGoalOption {
  id: DomainId;
  shortLabel: LocalizedText;
  headline: LocalizedText;
  benefits: LocalizedText[];
  timeline: LocalizedText;
  demoTab: 'website' | 'mobile' | 'ai' | 'business' | 'infra' | 'iot';
}

export interface ServiceItem {
  id: DomainId;
  title: LocalizedText;
  plainBenefit: LocalizedText;
  examples: LocalizedText;
  priceJuta: [number, number];
  weeks: [number, number];
}

export interface PortfolioProject {
  id: string;
  category: 'website_biz' | 'mobile' | 'ai' | 'infra' | 'iot';
  categoryLabel: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  resultBadge: LocalizedText;
  impact: LocalizedText[];
  simType: 'website' | 'mobile' | 'ai' | 'pos_pesantren' | 'network' | 'iot_parking';
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
