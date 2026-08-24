export type ServiceCategory = 'graphic-design' | 'excel-data' | 'ai-content';

export interface ServiceTier {
  name: string;
  priceGHS: number;
  priceUSD: number;
  turnaround: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface ServiceItem {
  id: ServiceCategory;
  title: string;
  tagline: string;
  iconName: string;
  badge: string;
  summary: string;
  targetClients: string[];
  skillsApplied: string[];
  tiers: ServiceTier[];
}

export type PortfolioCategory = 'all' | 'flyers' | 'websites' | 'ai-video' | 'excel';

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'flyers' | 'websites' | 'ai-video' | 'excel';
  categoryLabel: string;
  clientType: string;
  description: string;
  tags: string[];
  imagePlaceholderColor: string;
  accentColor: string;
  mediaType: 'image' | 'video-demo' | 'excel-sheet' | 'interactive-web';
  details: {
    problemSolved: string;
    skillsUsed: string[];
    turnaround: string;
    testimonial?: {
      quote: string;
      author: string;
      role: string;
    };
  };
  metrics?: { label: string; value: string }[];
}

export interface ContactFormData {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  serviceCategory: string;
  projectDescription: string;
  preferredContact: 'email' | 'whatsapp' | 'call';
}

export interface QuoteItem {
  id: string;
  title: string;
  category: string;
  priceGHS: number;
  priceUSD: number;
  unit: string;
  icon: string;
}
