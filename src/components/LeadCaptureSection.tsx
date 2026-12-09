import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { submitLead } from '../lib/cmsService';
import { trackAnalyticsEvent } from '../lib/seoAndAnalytics';
import type { IndustryItem, SiteSettings } from '../types';

interface LeadCaptureSectionProps {
  settings: SiteSettings;
  industries: IndustryItem[];
  defaultIndustrySlug?: string;
}

export function LeadCaptureSection({
  settings,
  industries,
  defaultIndustrySlug,
}: LeadCaptureSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedSlug, setSelectedSlug] = useState(
    defaultIndustrySlug || (industries[0]?.slug ?? 'general'),
  );
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedId, setSubmittedId] = useState('');

  useEffect(() => {
    if (defaultIndustrySlug) {
      setSelectedSlug(defaultIndustrySlug);
    }
  }, [defaultIndustrySlug]);

  const validatePhone = (val: string): boolean => {
    const digits = val.replace(/[\s.\-()]/g, '');
    return /^(\+?84|0)\d{8,10}$/.test(digits);
  };

  const validateEmail = (val: string): boolean => {
    if (!val.trim()) return true;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Vui lòng nhập họ và tên đầy đủ (tối thiểu 2 ký tự).');
      return;
    }
    if (!validatePhone(cleanPhone)) {
      setErrorMsg('Số điện thoại chưa đúng định dạng (ví dụ: 0909888668).');
      return;
    }
    if (!validateEmail(cleanEmail)) {
      setErrorMsg('Địa chỉ email không hợp lệ.');
      return;
    }

    const matchedIndustry = industries.find((i) => i.slug === selectedSlug);
    const industryTitle = matchedIndustry ? matchedIndustry.title : 'Tư vấn hợp tác chung';

    setSubmitting(true);
    try {
      const id = await submitLead({
        fullName: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        industrySlug: selectedSlug,
        industryTitle,
        message: message.trim(),
        sourcePath: window.location.pathname || '/',
      });
      trackAnalyticsEvent(settings.gaMeasurementId, 'generate_lead', {
        industry_slug: selectedSlug,
        industry_title: industryTitle,
      });
      setSubmittedId(id);
      setFullName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setErrorMsg('Không thể gửi thông tin lúc này. Vui lòng thử lại hoặc gọi trực tiếp hotline.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="lead-capture" className="py-16 lg:py-24 border-t border-neutral-200 bg-neutral-50">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: Direct contact context */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-medium text-blue-700">Kết nối trực tiếp</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 text-balance">
                Để lại thông tin để được tư vấn đúng nhu cầu
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">
                Chọn lĩnh vực bạn đang quan tâm. Thông tin được gửi trực tiếp đến hệ thống quản lý để tôi phản hồi nhanh nhất qua điện thoại hoặc Zalo.
              </p>
            </div>

            <div className="pt-4 border-t border-neutral-200 space-y-4 text-sm text-neutral-700">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-neutral-950">Hotline trực tiếp</p>
                  <p className="text-neutral-600 tabular-nums">{settings.contactPhone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-neutral-950">Email công việc</p>
                  <p className="text-neutral-600">{settings.contactEmail}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-neutral-950">Khu vực phục vụ</p>
                  <p className="text-neutral-600">{settings.contactAddress}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Lead Capture Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8">
              {submittedId ? (
                <div className="py-8 space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-neutral-950">
                    Đã tiếp nhận thông tin của bạn
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed max-w-md">
                    Cảm ơn bạn đã liên hệ. Yêu cầu tư vấn đã được lưu an toàn và tôi sẽ phản hồi sớm nhất qua số điện thoại bạn đã cung cấp.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedId('')}
                    className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-neutral-900 bg-neutral-100 hover:bg-blue-700 hover:text-white rounded-lg transition-colors cursor-pointer"
                  >
                    Gửi yêu cầu khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="lead-name" className="block text-sm font-medium text-neutral-900">
                        Họ và tên <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ví dụ: Nguyễn Văn An"
                        className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-950 placeholder:text-neutral-400 focus:bg-white focus:border-blue-700 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="lead-phone" className="block text-sm font-medium text-neutral-900">
                        Số điện thoại / Zalo <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0909 888 668"
                        className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-950 placeholder:text-neutral-400 focus:bg-white focus:border-blue-700 focus:outline-none transition-colors tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="lead-industry" className="block text-sm font-medium text-neutral-900">
                        Lĩnh vực quan tâm
                      </label>
                      <select
                        id="lead-industry"
                        value={selectedSlug}
                        onChange={(e) => setSelectedSlug(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-950 focus:bg-white focus:border-blue-700 focus:outline-none transition-colors"
                      >
                        {industries.map((item) => (
                          <option key={item.id} value={item.slug}>
                            {item.title}
                          </option>
                        ))}
                        <option value="general">Hợp tác đa lĩnh vực / Tư vấn chung</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="lead-email" className="block text-sm font-medium text-neutral-900">
                        Email (không bắt buộc)
                      </label>
                      <input
                        id="lead-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tenban@congty.vn"
                        className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-950 placeholder:text-neutral-400 focus:bg-white focus:border-blue-700 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="lead-message" className="block text-sm font-medium text-neutral-900">
                      Nhu cầu cụ thể
                    </label>
                    <textarea
                      id="lead-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Chia sẻ ngắn gọn mục tiêu tập luyện, model máy Haohsing, dàn loa hoặc khóa học Facebook Ads bạn đang tìm..."
                      className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-950 placeholder:text-neutral-400 focus:bg-white focus:border-blue-700 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-neutral-500">
                      Thông tin cá nhân được bảo mật và chỉ dùng cho mục đích tư vấn.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-neutral-950 hover:bg-blue-700 disabled:opacity-60 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? 'Đang gửi...' : 'Gửi yêu cầu tư vấn'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
