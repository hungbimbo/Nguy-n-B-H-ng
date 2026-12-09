export interface IndustryMetric {
  label: string;
  value: string;
}

export interface IndustryItem {
  id: string;
  slug: string;
  order: number;
  title: string;
  shortName: string;
  category: string;
  tagline: string;
  summary: string;
  description: string;
  imageUrl: string;
  externalUrl?: string;
  openExternalDirectly: boolean;
  ctaLabel: string;
  highlights: string[];
  metrics: IndustryMetric[];
  seoTitle: string;
  seoDescription: string;
  isPublished: boolean;
}

export interface SiteSettings {
  brandName: string;
  brandRole: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImageUrl: string;
  aboutTitle: string;
  aboutBio: string;
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
  zaloUrl?: string;
  facebookUrl?: string;
  customDomain?: string;
  autoSslEnabled: boolean;
  domainVerified: boolean;
  gaMeasurementId?: string;
  seoTitle: string;
  seoDescription: string;
}

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'archived';

export interface LeadSubmission {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  industrySlug: string;
  industryTitle: string;
  message?: string;
  sourcePath: string;
  status: LeadStatus;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type AppRoute =
  | { type: 'home' }
  | { type: 'industry'; slug: string }
  | { type: 'admin' };
