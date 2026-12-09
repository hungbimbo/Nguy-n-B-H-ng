import type { AppRoute, IndustryItem, SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
  industries: IndustryItem[];
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onSelectIndustry: (industry: IndustryItem) => void;
}

export function Footer({
  settings,
  industries,
  onNavigate,
  onSelectIndustry,
}: FooterProps) {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ type: 'home' });
              }}
              className="font-display text-xl font-bold tracking-tight text-neutral-950 hover:text-blue-700 transition-colors"
            >
              {settings.brandName}
            </a>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-sm">
              {settings.brandRole}
            </p>
            <div className="pt-2 text-sm text-neutral-600 space-y-1">
              <p>Hotline: {settings.contactPhone}</p>
              <p>Email: {settings.contactEmail}</p>
              <p>{settings.contactAddress}</p>
            </div>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-sm font-semibold text-neutral-950">Lĩnh vực hoạt động</p>
            <ul className="space-y-2">
              {industries.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectIndustry(item)}
                    className="text-sm text-neutral-600 hover:text-blue-700 transition-colors cursor-pointer text-left"
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-sm font-semibold text-neutral-950">Điều hướng nhanh</p>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'home' })}
                  className="hover:text-blue-700 transition-colors cursor-pointer"
                >
                  Trang chủ thương hiệu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'home' }, 'lead-capture')}
                  className="hover:text-blue-700 transition-colors cursor-pointer"
                >
                  Đăng ký tư vấn nhanh
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'admin' })}
                  className="hover:text-blue-700 transition-colors cursor-pointer"
                >
                  Hệ thống quản trị (CMS)
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            © {new Date().getFullYear()} {settings.brandName}. Bảo lưu mọi quyền.
          </p>
          <p>
            {settings.customDomain && settings.domainVerified
              ? `Tên miền: ${settings.customDomain} · SSL HTTPS`
              : 'Giao diện tối ưu SEO đa thiết bị'}
          </p>
        </div>
      </div>
    </footer>
  );
}
