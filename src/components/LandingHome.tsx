import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HUNG_SELECTED_PHOTOS } from '../data/defaultContent';
import type { IndustryItem, SiteSettings } from '../types';
import { IndustrySwitcherTabs } from './IndustrySwitcherTabs';
import { LeadCaptureSection } from './LeadCaptureSection';
import { PersonalStorySection } from './PersonalStorySection';
import { ResilientImage } from './ResilientImage';

interface LandingHomeProps {
  settings: SiteSettings;
  industries: IndustryItem[];
  onSelectIndustry: (industry: IndustryItem) => void;
  onScrollToLead: () => void;
}

const HERO_MOSAIC_CAPTIONS = [
  { src: HUNG_SELECTED_PHOTOS.showroomSuit, label: 'Showroom Âm thanh' },
  { src: HUNG_SELECTED_PHOTOS.singaporeExpo, label: 'Singapore Expo' },
  { src: HUNG_SELECTED_PHOTOS.bridgeRun, label: 'Kỷ luật đường chạy' },
  { src: HUNG_SELECTED_PHOTOS.familyFinish, label: 'Gia đình & Fit House 24' },
];

export function LandingHome({
  settings,
  industries,
  onSelectIndustry,
  onScrollToLead,
}: LandingHomeProps) {
  const leadIndustry = industries[0];
  const secondaryIndustries = industries.slice(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Hero Split Section */}
      <section className="pt-10 pb-12 lg:pt-16 lg:pb-20 bg-gradient-to-br from-[#081A4B] via-[#0F3182] to-[#0B2461] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Typographic Column */}
            <div className="lg:col-span-7 flex flex-col justify-between py-2 space-y-8">
              <div className="space-y-6">
                <h1 className="font-display text-[clamp(1.8rem,3.8vw,3.25rem)] font-extrabold tracking-tight leading-[1.12] max-w-2xl">
                  <span className="block text-amber-400 mb-4 text-center">
                    <span className="block whitespace-nowrap">NGUYỄN BÁ HƯNG</span>
                    <span className="block text-[clamp(1.5rem,2.8vw,2.35rem)] mt-1">là ai ?</span>
                  </span>
                  <span className="block text-white text-[clamp(1.12rem,1.9vw,1.5rem)] font-semibold leading-relaxed text-balance">
                    {settings.heroHeadline}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-blue-100 leading-relaxed max-w-xl">
                  {settings.heroSubheadline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onScrollToLead}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-neutral-950 bg-amber-400 hover:bg-white rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Đặt lịch tư vấn trực tiếp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#about-brand"
                  className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-white bg-white/10 border border-white/25 hover:bg-white hover:text-blue-950 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Đọc câu chuyện của tôi
                </a>
              </div>
            </div>

            {/* Right Visual Carrier: Editorial 2x2 Mosaic at crisp native 1:1 resolution */}
            <div className="lg:col-span-5 flex items-center">
              <div className="w-full bg-white border border-white/20 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xl">
                <div className="grid grid-cols-2 gap-3">
                  {HERO_MOSAIC_CAPTIONS.map((item, idx) => (
                    <figure
                      key={item.label}
                      className="group rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50"
                    >
                      <div className="aspect-square w-full overflow-hidden">
                        <ResilientImage
                          src={idx === 0 && settings.heroImageUrl ? settings.heroImageUrl : item.src}
                          alt={`${settings.brandName} — ${item.label}`}
                          loading="eager"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          fallbackLabel={item.label}
                        />
                      </div>
                      <figcaption className="px-2.5 py-2 text-xs font-semibold text-neutral-900 truncate">
                        {item.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Proof Strip directly below hero split */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                Từ 2013
              </p>
              <p className="text-sm text-blue-100">Phân phối Haohsing nhà máy &amp; bệnh viện</p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
                -10 kg · -12 cm
              </p>
              <p className="text-sm text-blue-100">Kết quả thay đổi thật tại Fit House 24</p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {String(industries.length).padStart(2, '0')}
              </p>
              <p className="text-sm text-blue-100">Lĩnh vực kinh doanh &amp; đào tạo trực tiếp</p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
                Singapore
              </p>
              <p className="text-sm text-blue-100">Học tập &amp; trở thành Coach Fit House 24</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 5-Industry Showcase */}
      <section id="linh-vuc" className="py-16 lg:py-24 border-t border-neutral-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-medium text-blue-700">Hệ sinh thái dịch vụ</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 text-balance">
                Năm lĩnh vực chuyên sâu — chọn tab để xem trang chi tiết
              </h2>
            </div>
          </div>

          {/* Highlight-on-Hover Quick Switch Tabs */}
          <IndustrySwitcherTabs industries={industries} onSelect={onSelectIndustry} />

          {/* Asymmetric Bento Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {leadIndustry && (
              <article
                onClick={() => onSelectIndustry(leadIndustry)}
                className="lg:col-span-2 group bg-neutral-50 border border-neutral-200 hover:border-blue-700 rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-6 h-64 sm:h-80 lg:h-[360px] overflow-hidden bg-neutral-100">
                  <ResilientImage
                    src={leadIndustry.imageUrl}
                    alt={leadIndustry.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackLabel={leadIndustry.title}
                  />
                </div>
                <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
                      <span className="font-mono tabular-nums text-blue-700">01</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadIndustry.category}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 group-hover:text-blue-700 transition-colors">
                      {leadIndustry.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {leadIndustry.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-200/80 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                      {leadIndustry.metrics.slice(0, 2).map((metric) => (
                        <div key={metric.label}>
                          <p className="font-display text-lg font-bold text-neutral-950 tabular-nums">
                            {metric.value}
                          </p>
                          <p className="text-xs text-neutral-500">{metric.label}</p>
                        </div>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-neutral-900 bg-white border border-neutral-200 group-hover:bg-blue-700 group-hover:text-white group-hover:border-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0">
                      <span>{leadIndustry.openExternalDirectly && leadIndustry.externalUrl ? 'Mở website' : 'Xem chi tiết'}</span>
                      {leadIndustry.openExternalDirectly && leadIndustry.externalUrl ? (
                        <ArrowUpRight className="w-4 h-4" />
                      ) : (
                        <ArrowRight className="w-4 h-4" />
                      )}
                    </span>
                  </div>
                </div>
              </article>
            )}

            {secondaryIndustries.map((item, idx) => {
              const hasDirectExternal = Boolean(item.externalUrl && item.openExternalDirectly);
              return (
                <article
                  key={item.id}
                  onClick={() => onSelectIndustry(item)}
                  className="group bg-neutral-50 border border-neutral-200 hover:border-blue-700 rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer flex flex-col"
                >
                  <div className="h-56 sm:h-64 overflow-hidden bg-neutral-100">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackLabel={item.title}
                    />
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
                        <span className="font-mono tabular-nums text-blue-700">
                          {String(idx + 2).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.category}</span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 group-hover:text-blue-700 transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-neutral-200/80 flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-neutral-500 truncate">
                        {item.metrics[0] ? `${item.metrics[0].value} · ${item.metrics[0].label}` : item.shortName}
                      </span>

                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold text-neutral-900 bg-white border border-neutral-200 group-hover:bg-blue-700 group-hover:text-white group-hover:border-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0">
                        <span>{hasDirectExternal ? 'Mở website' : 'Xem trang'}</span>
                        {hasDirectExternal ? (
                          <ArrowUpRight className="w-4 h-4" />
                        ) : (
                          <ArrowRight className="w-4 h-4" />
                        )}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Personal Story Section with Nguyễn Bá Hưng's real photos */}
      <PersonalStorySection settings={settings} onScrollToLead={onScrollToLead} />

      {/* Lead Capture Section */}
      <LeadCaptureSection settings={settings} industries={industries} />
    </motion.div>
  );
}
