import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import type { IndustryItem, SiteSettings } from '../types';
import { IndustrySwitcherTabs } from './IndustrySwitcherTabs';
import { LeadCaptureSection } from './LeadCaptureSection';
import { ResilientImage } from './ResilientImage';

interface IndustryDetailPageProps {
  settings: SiteSettings;
  industries: IndustryItem[];
  industry: IndustryItem;
  onBackHome: () => void;
  onSelectIndustry: (industry: IndustryItem) => void;
}

export function IndustryDetailPage({
  settings,
  industries,
  industry,
  onBackHome,
  onSelectIndustry,
}: IndustryDetailPageProps) {
  const currentIndex = industries.findIndex((i) => i.slug === industry.slug);
  const nextIndustry =
    industries.length > 1 ? industries[(currentIndex + 1) % industries.length] : null;
  const paragraphs = industry.description
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const scrollToForm = () => {
    const el = document.getElementById('lead-capture');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      key={industry.slug}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Top Smart Switcher Strip */}
      <section className="bg-white border-b border-neutral-200 py-5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-blue-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại trang chủ</span>
            </button>

            <span className="text-xs font-medium text-neutral-500 hidden sm:inline">
              {settings.brandName} · Chuyên trang lĩnh vực
            </span>
          </div>

          <IndustrySwitcherTabs
            industries={industries}
            activeSlug={industry.slug}
            onSelect={onSelectIndustry}
          />
        </div>
      </section>

      {/* Industry Hero & Details */}
      <section className="py-12 lg:py-20 bg-neutral-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-medium text-neutral-500">
                  <span className="font-mono text-blue-700 tabular-nums">
                    {String(currentIndex + 1).padStart(2, '0')}
                  </span>
                  <span className="mx-2 text-neutral-300" aria-hidden="true">·</span>
                  <span>{industry.category}</span>
                </p>

                <h1 className="font-display text-[clamp(2rem,3.8vw,3.15rem)] font-bold tracking-tight leading-[1.14] text-neutral-950 text-balance">
                  {industry.title}
                </h1>

                <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
                  {industry.tagline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-neutral-950 hover:bg-blue-700 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{industry.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {industry.externalUrl && (
                  <a
                    href={industry.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-blue-700 bg-white border border-blue-200 hover:bg-blue-700 hover:text-white hover:border-blue-700 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Truy cập website riêng</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-[300px] sm:h-[380px] lg:h-full lg:min-h-[380px] rounded-2xl overflow-hidden border border-neutral-200 bg-white">
                <ResilientImage
                  src={industry.imageUrl}
                  alt={industry.title}
                  loading="eager"
                  className="w-full h-full object-cover"
                  fallbackLabel={industry.title}
                />
              </div>
            </div>
          </div>

          {/* Metrics Strip */}
          {industry.metrics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-neutral-200">
              {industry.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-white border border-neutral-200 rounded-xl p-6 space-y-1"
                >
                  <p className="font-display text-2xl sm:text-3xl font-bold text-neutral-950 tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-sm text-neutral-600">{metric.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Narrative + Numbered Highlights */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-4">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950">
                Tổng quan giải pháp &amp; giá trị mang lại
              </h2>
              <div className="space-y-4 text-base text-neutral-700 leading-relaxed">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-5">
                <h3 className="font-display text-lg font-bold text-neutral-950">
                  Điểm nổi bật triển khai
                </h3>
                <ul className="space-y-3.5">
                  {industry.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-neutral-700 leading-relaxed">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-blue-50 text-blue-700 shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {nextIndustry && (
                  <div className="pt-5 border-t border-neutral-100">
                    <button
                      type="button"
                      onClick={() => onSelectIndustry(nextIndustry)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-neutral-50 hover:bg-blue-700 text-neutral-800 hover:text-white transition-colors duration-150 text-sm font-medium cursor-pointer group"
                    >
                      <span className="truncate">
                        Lĩnh vực tiếp theo: {nextIndustry.shortName}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-selected Lead Capture Form */}
      <LeadCaptureSection
        settings={settings}
        industries={industries}
        defaultIndustrySlug={industry.slug}
      />
    </motion.div>
  );
}
