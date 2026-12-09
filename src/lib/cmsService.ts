import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { DEFAULT_INDUSTRIES, DEFAULT_SITE_SETTINGS } from '../data/defaultContent';
import type { IndustryItem, LeadStatus, LeadSubmission, SiteSettings } from '../types';
import { OperationType, db, handleFirestoreError } from './firebase';

function clampString(val: string | undefined, maxLen: number): string {
  return (val || '').trim().slice(0, maxLen);
}

function formatTimestamp(ts: unknown): string | undefined {
  if (!ts) return undefined;
  if (typeof ts === 'object' && ts !== null && 'toDate' in ts && typeof (ts as { toDate: () => Date }).toDate === 'function') {
    return (ts as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof ts === 'string') return ts;
  return undefined;
}

function sanitizeSiteSettingsPayload(settings: SiteSettings) {
  const payload: Record<string, unknown> = {
    brandName: clampString(settings.brandName, 80) || DEFAULT_SITE_SETTINGS.brandName,
    brandRole: clampString(settings.brandRole, 140) || DEFAULT_SITE_SETTINGS.brandRole,
    heroHeadline: clampString(settings.heroHeadline, 350) || DEFAULT_SITE_SETTINGS.heroHeadline,
    heroSubheadline: clampString(settings.heroSubheadline, 450) || DEFAULT_SITE_SETTINGS.heroSubheadline,
    heroImageUrl: clampString(settings.heroImageUrl, 2000) || DEFAULT_SITE_SETTINGS.heroImageUrl,
    aboutTitle: clampString(settings.aboutTitle, 140) || DEFAULT_SITE_SETTINGS.aboutTitle,
    aboutBio: clampString(settings.aboutBio, 1500) || DEFAULT_SITE_SETTINGS.aboutBio,
    contactPhone: clampString(settings.contactPhone, 60) || DEFAULT_SITE_SETTINGS.contactPhone,
    contactEmail: clampString(settings.contactEmail, 120) || DEFAULT_SITE_SETTINGS.contactEmail,
    contactAddress: clampString(settings.contactAddress, 240) || DEFAULT_SITE_SETTINGS.contactAddress,
    zaloUrl: clampString(settings.zaloUrl, 500),
    facebookUrl: clampString(settings.facebookUrl, 500),
    customDomain: clampString(settings.customDomain, 253)
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/\/.*$/, ''),
    autoSslEnabled: Boolean(settings.autoSslEnabled),
    domainVerified: Boolean(settings.domainVerified),
    gaMeasurementId: clampString(settings.gaMeasurementId, 32).toUpperCase(),
    seoTitle: clampString(settings.seoTitle, 120) || DEFAULT_SITE_SETTINGS.seoTitle,
    seoDescription: clampString(settings.seoDescription, 320) || DEFAULT_SITE_SETTINGS.seoDescription,
    updatedAt: serverTimestamp(),
  };
  return payload;
}

function sanitizeIndustryPayload(item: IndustryItem) {
  const cleanSlug =
    clampString(item.slug, 64)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'linh-vuc';

  const cleanHighlights = (item.highlights || [])
    .map((h) => clampString(h, 240))
    .filter((h) => h.length > 0)
    .slice(0, 8);

  const cleanMetrics = (item.metrics || [])
    .filter((m) => m.label.trim().length > 0 && m.value.trim().length > 0)
    .slice(0, 4)
    .map((m) => ({
      label: clampString(m.label, 80),
      value: clampString(m.value, 40),
    }));

  return {
    slug: cleanSlug,
    order: Math.max(1, Math.min(100, Number(item.order) || 1)),
    title: clampString(item.title, 120) || 'Lĩnh vực kinh doanh',
    shortName: clampString(item.shortName, 40) || 'Dịch vụ',
    category: clampString(item.category, 60) || 'Dịch vụ',
    tagline: clampString(item.tagline, 180) || 'Giải pháp chuyên nghiệp',
    summary: clampString(item.summary, 360) || 'Thông tin đang được cập nhật.',
    description: clampString(item.description, 4000) || 'Nội dung chi tiết đang được cập nhật.',
    imageUrl: clampString(item.imageUrl, 2000) || DEFAULT_INDUSTRIES[0].imageUrl,
    externalUrl: clampString(item.externalUrl, 500),
    openExternalDirectly: Boolean(item.openExternalDirectly),
    ctaLabel: clampString(item.ctaLabel, 60) || 'Đăng ký tư vấn',
    highlights: cleanHighlights,
    metrics: cleanMetrics,
    seoTitle: clampString(item.seoTitle, 120) || clampString(item.title, 120),
    seoDescription: clampString(item.seoDescription, 320) || clampString(item.summary, 320),
    isPublished: Boolean(item.isPublished),
    updatedAt: serverTimestamp(),
  };
}

export async function fetchPublicSiteSettings(): Promise<{ settings: SiteSettings; fromCloud: boolean }> {
  const path = 'siteSettings/main';
  try {
    const snap = await getDoc(doc(db, 'siteSettings', 'main'));
    if (!snap.exists()) {
      return { settings: DEFAULT_SITE_SETTINGS, fromCloud: false };
    }
    const data = snap.data();
    return {
      fromCloud: true,
      settings: {
        ...DEFAULT_SITE_SETTINGS,
        brandName: data.brandName ?? DEFAULT_SITE_SETTINGS.brandName,
        brandRole: data.brandRole ?? DEFAULT_SITE_SETTINGS.brandRole,
        heroHeadline: data.heroHeadline ?? DEFAULT_SITE_SETTINGS.heroHeadline,
        heroSubheadline: data.heroSubheadline ?? DEFAULT_SITE_SETTINGS.heroSubheadline,
        heroImageUrl: data.heroImageUrl ?? DEFAULT_SITE_SETTINGS.heroImageUrl,
        aboutTitle: data.aboutTitle ?? DEFAULT_SITE_SETTINGS.aboutTitle,
        aboutBio: data.aboutBio ?? DEFAULT_SITE_SETTINGS.aboutBio,
        contactPhone: data.contactPhone ?? DEFAULT_SITE_SETTINGS.contactPhone,
        contactEmail: data.contactEmail ?? DEFAULT_SITE_SETTINGS.contactEmail,
        contactAddress: data.contactAddress ?? DEFAULT_SITE_SETTINGS.contactAddress,
        zaloUrl: data.zaloUrl ?? '',
        facebookUrl: data.facebookUrl ?? '',
        customDomain: data.customDomain ?? '',
        autoSslEnabled: Boolean(data.autoSslEnabled),
        domainVerified: Boolean(data.domainVerified),
        gaMeasurementId: data.gaMeasurementId ?? '',
        seoTitle: data.seoTitle ?? DEFAULT_SITE_SETTINGS.seoTitle,
        seoDescription: data.seoDescription ?? DEFAULT_SITE_SETTINGS.seoDescription,
      },
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchPublicIndustries(): Promise<{ industries: IndustryItem[]; fromCloud: boolean }> {
  const path = 'industries';
  try {
    const q = query(collection(db, path), where('isPublished', '==', true), limit(25));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      return { industries: DEFAULT_INDUSTRIES, fromCloud: false };
    }
    const items: IndustryItem[] = snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        slug: data.slug || docSnap.id,
        order: Number(data.order) || 1,
        title: data.title || '',
        shortName: data.shortName || '',
        category: data.category || '',
        tagline: data.tagline || '',
        summary: data.summary || '',
        description: data.description || '',
        imageUrl: data.imageUrl || DEFAULT_INDUSTRIES[0].imageUrl,
        externalUrl: data.externalUrl || '',
        openExternalDirectly: Boolean(data.openExternalDirectly),
        ctaLabel: data.ctaLabel || 'Đăng ký tư vấn',
        highlights: Array.isArray(data.highlights) ? data.highlights : [],
        metrics: Array.isArray(data.metrics) ? data.metrics : [],
        seoTitle: data.seoTitle || data.title || '',
        seoDescription: data.seoDescription || data.summary || '',
        isPublished: Boolean(data.isPublished),
      };
    });
    items.sort((a, b) => a.order - b.order);
    return { industries: items, fromCloud: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllIndustriesAdmin(): Promise<IndustryItem[]> {
  const path = 'industries';
  try {
    const q = query(collection(db, path), limit(50));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      return DEFAULT_INDUSTRIES;
    }
    const items: IndustryItem[] = snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        slug: data.slug || docSnap.id,
        order: Number(data.order) || 1,
        title: data.title || '',
        shortName: data.shortName || '',
        category: data.category || '',
        tagline: data.tagline || '',
        summary: data.summary || '',
        description: data.description || '',
        imageUrl: data.imageUrl || DEFAULT_INDUSTRIES[0].imageUrl,
        externalUrl: data.externalUrl || '',
        openExternalDirectly: Boolean(data.openExternalDirectly),
        ctaLabel: data.ctaLabel || 'Đăng ký tư vấn',
        highlights: Array.isArray(data.highlights) ? data.highlights : [],
        metrics: Array.isArray(data.metrics) ? data.metrics : [],
        seoTitle: data.seoTitle || data.title || '',
        seoDescription: data.seoDescription || data.summary || '',
        isPublished: Boolean(data.isPublished),
      };
    });
    items.sort((a, b) => a.order - b.order);
    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveSiteSettings(settings: SiteSettings): Promise<void> {
  const path = 'siteSettings/main';
  try {
    await setDoc(doc(db, 'siteSettings', 'main'), sanitizeSiteSettingsPayload(settings));
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveIndustry(item: IndustryItem): Promise<void> {
  const sanitized = sanitizeIndustryPayload(item);
  const docId = (item.id || sanitized.slug).replace(/[^a-zA-Z0-9_-]/g, '-');
  const path = `industries/${docId}`;
  try {
    await setDoc(doc(db, 'industries', docId), sanitized);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteIndustryAdmin(id: string): Promise<void> {
  const path = `industries/${id}`;
  try {
    await deleteDoc(doc(db, 'industries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedDefaultCmsContent(
  settings: SiteSettings = DEFAULT_SITE_SETTINGS,
  industries: IndustryItem[] = DEFAULT_INDUSTRIES,
): Promise<void> {
  const path = 'siteSettings/main';
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'siteSettings', 'main'), sanitizeSiteSettingsPayload(settings));
    for (const industry of industries.slice(0, 8)) {
      const sanitized = sanitizeIndustryPayload(industry);
      const docId = industry.id || sanitized.slug;
      batch.set(doc(db, 'industries', docId), sanitized);
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function submitLead(input: {
  fullName: string;
  phone: string;
  email?: string;
  industrySlug: string;
  industryTitle: string;
  message?: string;
  sourcePath: string;
}): Promise<string> {
  const path = 'leads';
  try {
    const payload = {
      fullName: clampString(input.fullName, 100),
      phone: clampString(input.phone, 25),
      email: clampString(input.email, 120),
      industrySlug: clampString(input.industrySlug, 80) || 'general',
      industryTitle: clampString(input.industryTitle, 120) || 'Tư vấn chung',
      message: clampString(input.message, 1000),
      sourcePath: clampString(input.sourcePath, 200) || '/',
      status: 'new',
      createdAt: serverTimestamp(),
    };
    const ref = await addDoc(collection(db, path), payload);
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchLeadsAdmin(): Promise<LeadSubmission[]> {
  const path = 'leads';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        fullName: data.fullName || '',
        phone: data.phone || '',
        email: data.email || '',
        industrySlug: data.industrySlug || '',
        industryTitle: data.industryTitle || '',
        message: data.message || '',
        sourcePath: data.sourcePath || '/',
        status: (data.status as LeadStatus) || 'new',
        notes: data.notes || '',
        createdAt: formatTimestamp(data.createdAt),
        updatedAt: formatTimestamp(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateLeadAdmin(
  leadId: string,
  status: LeadStatus,
  notes: string,
): Promise<void> {
  const path = `leads/${leadId}`;
  try {
    await updateDoc(doc(db, 'leads', leadId), {
      status,
      notes: clampString(notes, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteLeadAdmin(leadId: string): Promise<void> {
  const path = `leads/${leadId}`;
  try {
    await deleteDoc(doc(db, 'leads', leadId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
