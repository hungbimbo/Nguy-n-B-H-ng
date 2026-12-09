import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import type { AppRoute, IndustryItem } from '../types';

interface NavbarProps {
  brandName: string;
  industries: IndustryItem[];
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onSelectIndustry: (industry: IndustryItem) => void;
}

export function Navbar({
  brandName,
  industries,
  currentRoute,
  onNavigate,
  onSelectIndustry,
}: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleIndustryPick = (industry: IndustryItem) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onSelectIndustry(industry);
  };

  return (
    <header className="sticky top-0 z-40 bg-neutral-50/90 backdrop-blur-md border-b border-neutral-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigate({ type: 'home' });
          }}
          className="font-display text-lg font-bold tracking-tight text-neutral-950 hover:text-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          {brandName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className={`px-2.5 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              currentRoute.type === 'home'
                ? 'text-blue-700 bg-blue-50'
                : 'text-neutral-600 hover:text-blue-700 hover:bg-blue-50/70'
            }`}
          >
            Trang chủ
          </button>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              aria-expanded={dropdownOpen}
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                currentRoute.type === 'industry'
                  ? 'text-blue-700 bg-blue-50'
                  : 'text-neutral-600 hover:text-blue-700 hover:bg-blue-50/70'
              }`}
            >
              <span>Lĩnh Vực</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${dropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-80">
                <div className="bg-white border border-neutral-200 rounded-xl shadow-lg p-2 space-y-1">
                  {industries.map((item, idx) => {
                    const isActive =
                      currentRoute.type === 'industry' && currentRoute.slug === item.slug;
                    const hasExternalDirect = Boolean(item.externalUrl && item.openExternalDirectly);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleIndustryPick(item)}
                        className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors duration-150 flex items-center justify-between gap-3 cursor-pointer group ${
                          isActive
                            ? 'bg-blue-700 text-white'
                            : 'text-neutral-800 hover:bg-blue-700 hover:text-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold truncate">
                            {String(idx + 1).padStart(2, '0')}. {item.shortName}
                          </div>
                          <div
                            className={`text-xs truncate ${
                              isActive
                                ? 'text-blue-100'
                                : 'text-neutral-500 group-hover:text-blue-100'
                            }`}
                          >
                            {item.category}
                          </div>
                        </div>
                        {hasExternalDirect && (
                          <ArrowUpRight className="w-4 h-4 shrink-0 opacity-80" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' }, 'about-brand')}
            className="px-2.5 py-1.5 rounded-md text-sm font-medium text-neutral-600 hover:text-blue-700 hover:bg-blue-50/70 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Câu chuyện
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ type: 'admin' })}
            className={`px-2.5 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              currentRoute.type === 'admin'
                ? 'text-blue-700 bg-blue-50'
                : 'text-neutral-600 hover:text-blue-700 hover:bg-blue-50/70'
            }`}
          >
            Quản trị
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate(
                currentRoute.type === 'industry' ? currentRoute : { type: 'home' },
                'lead-capture',
              );
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-neutral-950 hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Liên Hệ
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-neutral-200 bg-white text-neutral-800 hover:border-blue-700 hover:text-blue-700 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate({ type: 'home' });
            }}
            className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              currentRoute.type === 'home'
                ? 'bg-blue-700 text-white'
                : 'text-neutral-800 hover:bg-blue-50 hover:text-blue-700'
            }`}
          >
            Trang chủ
          </button>

          <div className="pt-1 pb-2 space-y-1 border-y border-neutral-100">
            <p className="px-3 py-1 text-xs font-medium text-neutral-500">
              Chuyển nhanh 5 lĩnh vực
            </p>
            {industries.map((item, idx) => {
              const isActive =
                currentRoute.type === 'industry' && currentRoute.slug === item.slug;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleIndustryPick(item)}
                  className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-blue-700 text-white'
                      : 'text-neutral-800 hover:bg-blue-700 hover:text-white'
                  }`}
                >
                  <span>
                    {String(idx + 1).padStart(2, '0')}. {item.shortName}
                  </span>
                  {item.externalUrl && item.openExternalDirectly && (
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate({ type: 'admin' });
            }}
            className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              currentRoute.type === 'admin'
                ? 'bg-blue-700 text-white'
                : 'text-neutral-800 hover:bg-blue-50 hover:text-blue-700'
            }`}
          >
            Quản trị nội dung (CMS)
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate(
                currentRoute.type === 'industry' ? currentRoute : { type: 'home' },
                'lead-capture',
              );
            }}
            className="w-full py-3 px-4 rounded-lg text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 transition-colors cursor-pointer"
          >
            Liên hệ tư vấn
          </button>
        </div>
      )}
    </header>
  );
}
