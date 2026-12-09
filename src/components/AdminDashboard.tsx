import { useCallback, useEffect, useMemo, useState } from 'react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_IMAGE_PRESETS } from '../data/defaultContent';
import {
  deleteIndustryAdmin,
  deleteLeadAdmin,
  fetchAllIndustriesAdmin,
  fetchLeadsAdmin,
  saveIndustry,
  saveSiteSettings,
  seedDefaultCmsContent,
  updateLeadAdmin,
} from '../lib/cmsService';
import { ADMIN_EMAIL, auth, googleProvider } from '../lib/firebase';
import type { IndustryItem, LeadStatus, LeadSubmission, SiteSettings } from '../types';
import { ResilientImage } from './ResilientImage';

interface AdminDashboardProps {
  user: User | null;
  authReady: boolean;
  settings: SiteSettings;
  industries: IndustryItem[];
  onRefreshPublicData: () => Promise<void>;
  onBackHome: () => void;
}

type AdminTab = 'industries' | 'brand' | 'leads' | 'domain_seo';

const STATUS_LABELS: Record<LeadStatus, string> = {
  new: 'Mới tiếp nhận',
  contacted: 'Đã liên hệ',
  qualified: 'Tiềm năng cao',
  archived: 'Lưu trữ',
};

export function AdminDashboard({
  user,
  authReady,
  settings,
  industries,
  onRefreshPublicData,
  onBackHome,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('industries');
  const [brandDraft, setBrandDraft] = useState<SiteSettings>(settings);
  const [adminIndustries, setAdminIndustries] = useState<IndustryItem[]>(industries);
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>(industries[0]?.id || '');
  const [industryDraft, setIndustryDraft] = useState<IndustryItem | null>(industries[0] || null);
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [leadFilter, setLeadFilter] = useState<LeadStatus | 'all'>('all');
  const [leadSearch, setLeadSearch] = useState('');
  const [loadingAdminData, setLoadingAdminData] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [dnsCheckResult, setDnsCheckResult] = useState<{
    checkedDomain: string;
    hasRecords: boolean;
    records: string[];
    httpsActive: boolean;
  } | null>(null);
  const [checkingDns, setCheckingDns] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');

  const isAuthorizedAdmin = Boolean(
    user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase(),
  );

  useEffect(() => {
    setBrandDraft(settings);
  }, [settings]);

  useEffect(() => {
    if (adminIndustries.length > 0 && !selectedIndustryId) {
      setSelectedIndustryId(adminIndustries[0].id);
      setIndustryDraft(adminIndustries[0]);
    }
  }, [adminIndustries, selectedIndustryId]);

  const loadAdminResources = useCallback(async () => {
    if (!isAuthorizedAdmin) return;
    setLoadingAdminData(true);
    try {
      const [allInd, allLeads] = await Promise.all([
        fetchAllIndustriesAdmin(),
        fetchLeadsAdmin(),
      ]);
      setAdminIndustries(allInd);
      setLeads(allLeads);
      const current = allInd.find((i) => i.id === selectedIndustryId) || allInd[0] || null;
      if (current) {
        setSelectedIndustryId(current.id);
        setIndustryDraft(current);
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể tải dữ liệu quản trị.',
      });
    } finally {
      setLoadingAdminData(false);
    }
  }, [isAuthorizedAdmin, selectedIndustryId]);

  useEffect(() => {
    void loadAdminResources();
  }, [loadAdminResources]);

  const handleSignIn = async () => {
    setFeedback(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setFeedback({
        type: 'error',
        text: 'Đăng nhập Google bị hủy hoặc gặp lỗi. Vui lòng thử lại.',
      });
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleSelectIndustryEdit = (item: IndustryItem) => {
    setSelectedIndustryId(item.id);
    setIndustryDraft({ ...item });
    setFeedback(null);
  };

  const handleCreateNewIndustry = () => {
    const nextOrder = adminIndustries.length + 1;
    const newSlug = `dich-vu-moi-${nextOrder}`;
    const newItem: IndustryItem = {
      id: newSlug,
      slug: newSlug,
      order: nextOrder,
      title: `Lĩnh vực mới ${nextOrder}`,
      shortName: `Ngành ${nextOrder}`,
      category: 'Dịch vụ mới',
      tagline: 'Mô tả ngắn giá trị cốt lõi của lĩnh vực.',
      summary: 'Tóm tắt ngắn gọn hiển thị trên thẻ ngoài trang chủ.',
      description: 'Nội dung giới thiệu chi tiết về sản phẩm, dịch vụ và cam kết chất lượng.',
      imageUrl: STUDIO_IMAGE_PRESETS[0].url,
      externalUrl: '',
      openExternalDirectly: false,
      ctaLabel: 'Đăng ký tư vấn ngay',
      highlights: ['Ưu điểm nổi bật 1', 'Ưu điểm nổi bật 2'],
      metrics: [{ value: '100%', label: 'Cam kết chất lượng' }],
      seoTitle: `Lĩnh vực mới ${nextOrder} – ${brandDraft.brandName}`,
      seoDescription: 'Thông tin chi tiết về dịch vụ và giải pháp chuyên nghiệp.',
      isPublished: true,
    };
    setSelectedIndustryId(newItem.id);
    setIndustryDraft(newItem);
  };

  const handleSaveIndustry = async () => {
    if (!industryDraft) return;
    setSaving(true);
    setFeedback(null);
    try {
      await saveIndustry(industryDraft);
      await onRefreshPublicData();
      await loadAdminResources();
      setFeedback({ type: 'success', text: `Đã lưu cập nhật cho "${industryDraft.title}".` });
    } catch {
      setFeedback({ type: 'error', text: 'Lỗi khi lưu ngành nghề. Kiểm tra lại thông tin nhập.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteIndustry = async (id: string) => {
    setSaving(true);
    setFeedback(null);
    try {
      await deleteIndustryAdmin(id);
      await onRefreshPublicData();
      const updated = adminIndustries.filter((i) => i.id !== id);
      setAdminIndustries(updated);
      const next = updated[0] || null;
      setSelectedIndustryId(next?.id || '');
      setIndustryDraft(next);
      setFeedback({ type: 'success', text: 'Đã xóa mục ngành nghề khỏi hệ thống.' });
    } catch {
      setFeedback({ type: 'error', text: 'Không thể xóa mục này.' });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveBrandOrDomain = async (successMessage: string) => {
    setSaving(true);
    setFeedback(null);
    try {
      await saveSiteSettings(brandDraft);
      await onRefreshPublicData();
      setFeedback({ type: 'success', text: successMessage });
    } catch {
      setFeedback({ type: 'error', text: 'Không thể lưu cấu hình lên máy chủ.' });
    } finally {
      setSaving(false);
    }
  };

  const handleSeedCloud = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      await seedDefaultCmsContent(brandDraft, adminIndustries);
      await onRefreshPublicData();
      await loadAdminResources();
      setFeedback({
        type: 'success',
        text: 'Đã đồng bộ toàn bộ hồ sơ thương hiệu và 5 ngành nghề lên cơ sở dữ liệu Cloud.',
      });
    } catch {
      setFeedback({ type: 'error', text: 'Lỗi khi đồng bộ dữ liệu mẫu.' });
    } finally {
      setSaving(false);
    }
  };

  const handleVerifyDomainDns = async () => {
    const cleanDomain = (brandDraft.customDomain || '')
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/\/.*$/, '');

    if (!cleanDomain || !cleanDomain.includes('.')) {
      setFeedback({ type: 'error', text: 'Vui lòng nhập tên miền hợp lệ (ví dụ: thuonghieu.vn).' });
      return;
    }

    setCheckingDns(true);
    setFeedback(null);
    try {
      const [aRes, cnameRes] = await Promise.all([
        fetch(`https://dns.google/resolve?name=${encodeURIComponent(cleanDomain)}&type=A`),
        fetch(`https://dns.google/resolve?name=${encodeURIComponent(cleanDomain)}&type=CNAME`),
      ]);
      const aJson = (await aRes.json()) as { Answer?: Array<{ data: string }> };
      const cnameJson = (await cnameRes.json()) as { Answer?: Array<{ data: string }> };

      const records: string[] = [
        ...(aJson.Answer || []).map((r) => `A: ${r.data}`),
        ...(cnameJson.Answer || []).map((r) => `CNAME: ${r.data}`),
      ];
      const hasRecords = records.length > 0;
      const httpsActive = window.location.protocol === 'https:';

      setDnsCheckResult({
        checkedDomain: cleanDomain,
        hasRecords,
        records,
        httpsActive,
      });

      const updatedSettings = {
        ...brandDraft,
        customDomain: cleanDomain,
        domainVerified: hasRecords,
      };
      setBrandDraft(updatedSettings);
      await saveSiteSettings(updatedSettings);
      await onRefreshPublicData();
    } catch {
      setFeedback({
        type: 'error',
        text: 'Không thể truy vấn DNS công khai lúc này. Vui lòng thử lại sau.',
      });
    } finally {
      setCheckingDns(false);
    }
  };

  const handleCopyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      // Ignore clipboard failure in restricted iframes
    }
  };

  const handleUpdateLead = async (leadId: string, status: LeadStatus, notes: string) => {
    try {
      await updateLeadAdmin(leadId, status, notes);
      setLeads((prev) =>
        prev.map((item) => (item.id === leadId ? { ...item, status, notes } : item)),
      );
      setFeedback({ type: 'success', text: 'Đã cập nhật trạng thái khách hàng.' });
    } catch {
      setFeedback({ type: 'error', text: 'Không thể cập nhật trạng thái khách hàng.' });
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    try {
      await deleteLeadAdmin(leadId);
      setLeads((prev) => prev.filter((item) => item.id !== leadId));
      setFeedback({ type: 'success', text: 'Đã xóa thông tin liên hệ.' });
    } catch {
      setFeedback({ type: 'error', text: 'Không thể xóa bản ghi.' });
    }
  };

  const handleExportCsv = () => {
    const header = ['Họ tên', 'Số điện thoại', 'Email', 'Lĩnh vực', 'Lời nhắn', 'Trạng thái', 'Ghi chú', 'Ngày gửi'];
    const rows = filteredLeads.map((l) => [
      l.fullName,
      l.phone,
      l.email || '',
      l.industryTitle,
      (l.message || '').replace(/\n/g, ' '),
      STATUS_LABELS[l.status],
      (l.notes || '').replace(/\n/g, ' '),
      l.createdAt ? new Date(l.createdAt).toLocaleString('vi-VN') : '',
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `khach-hang-tiem-nang-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const filteredLeads = useMemo(() => {
    return leads.filter((item) => {
      if (leadFilter !== 'all' && item.status !== leadFilter) return false;
      if (leadSearch.trim()) {
        const q = leadSearch.trim().toLowerCase();
        return (
          item.fullName.toLowerCase().includes(q) ||
          item.phone.toLowerCase().includes(q) ||
          item.industryTitle.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [leads, leadFilter, leadSearch]);

  if (!authReady) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <p className="text-sm text-neutral-600">Đang kiểm tra phiên đăng nhập quản trị...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <section className="py-16 lg:py-24 px-4">
        <div className="max-w-md mx-auto bg-white border border-neutral-200 rounded-2xl p-8 space-y-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 text-blue-700">
            <Lock className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-2xl font-bold text-neutral-950">
              Hệ thống quản trị nội dung (CMS)
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Đăng nhập bằng tài khoản Google quản trị ({ADMIN_EMAIL}) để chỉnh sửa 5 ngành nghề, thêm liên kết website riêng, cấu hình tên miền, Google Analytics và xem danh sách khách hàng tiềm năng.
            </p>
          </div>
          {feedback && (
            <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
              {feedback.text}
            </p>
          )}
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleSignIn}
              className="w-full py-3 px-4 rounded-xl bg-neutral-950 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Đăng nhập bằng Google
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="w-full py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-sm font-medium transition-colors cursor-pointer"
            >
              Quay lại trang chủ
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <section className="py-16 lg:py-24 px-4">
        <div className="max-w-md mx-auto bg-white border border-neutral-200 rounded-2xl p-8 space-y-5">
          <h1 className="font-display text-2xl font-bold text-neutral-950">
            Tài khoản chưa có quyền quản trị
          </h1>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Bạn đang đăng nhập bằng <span className="font-semibold text-neutral-900">{user.email}</span>. Chỉ tài khoản quản trị viên ({ADMIN_EMAIL}) mới có quyền truy cập hệ thống chỉnh sửa CMS và danh sách khách hàng.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleSignOut}
              className="flex-1 py-2.5 px-4 rounded-xl bg-neutral-950 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Đổi tài khoản
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="flex-1 py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-sm font-medium transition-colors cursor-pointer"
            >
              Về trang chủ
            </button>
          </div>
        </div>
      </section>
    );
  }

  const hostTarget = window.location.hostname || 'your-app.run.app';

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="py-10 lg:py-14 bg-neutral-50 min-h-[80vh]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
          <div className="space-y-1">
            <p className="text-xs font-medium text-blue-700">Bảng điều khiển quản trị viên</p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-950">
              Quản lý thương hiệu &amp; hệ sinh thái
            </h1>
            <p className="text-sm text-neutral-600">
              Đang đăng nhập: {user.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSeedCloud}
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-neutral-800 bg-white border border-neutral-200 hover:border-blue-700 hover:text-blue-700 rounded-xl transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${saving ? 'animate-spin' : ''}`} />
              <span>Đồng bộ dữ liệu lên Cloud</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-neutral-700 bg-white border border-neutral-200 hover:bg-neutral-100 rounded-xl transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>

        {/* Admin Section Tabs (vivid hover highlight) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { id: 'industries', label: '5 Ngành nghề & Link Web' },
            { id: 'brand', label: 'Thương hiệu & Liên hệ' },
            { id: 'leads', label: `Khách hàng (${leads.length})` },
            { id: 'domain_seo', label: 'Tên miền, SSL & Analytics' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id as AdminTab);
                  setFeedback(null);
                }}
                className={`px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-neutral-700 border-neutral-200 hover:bg-blue-700 hover:text-white hover:border-blue-700'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            role="status"
            className={`px-4 py-3 rounded-xl border text-sm font-medium flex items-center gap-2 ${
              feedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{feedback.text}</span>
          </div>
        )}

        {/* TAB 1: INDUSTRIES CMS */}
        {activeTab === 'industries' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 bg-white border border-neutral-200 rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between px-2 py-1">
                <p className="text-sm font-semibold text-neutral-950">Danh sách ngành nghề</p>
                <button
                  type="button"
                  onClick={handleCreateNewIndustry}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-700 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm mới</span>
                </button>
              </div>

              {loadingAdminData ? (
                <p className="text-xs text-neutral-500 p-3">Đang tải danh sách...</p>
              ) : (
                <div className="space-y-1.5">
                  {adminIndustries.map((item) => {
                    const isSelected = industryDraft?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectIndustryEdit(item)}
                        className={`w-full text-left px-3.5 py-3 rounded-xl transition-colors duration-150 cursor-pointer border ${
                          isSelected
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-neutral-50 text-neutral-800 border-transparent hover:bg-blue-50 hover:text-blue-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold truncate">
                            {String(item.order).padStart(2, '0')}. {item.shortName}
                          </span>
                          {item.externalUrl && (
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
                          )}
                        </div>
                        <p
                          className={`text-xs truncate mt-0.5 ${
                            isSelected ? 'text-blue-100' : 'text-neutral-500'
                          }`}
                        >
                          {item.title}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {industryDraft && (
              <div className="lg:col-span-8 bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-neutral-100">
                  <div>
                    <h2 className="font-display text-xl font-bold text-neutral-950">
                      Chỉnh sửa: {industryDraft.title}
                    </h2>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Đường dẫn trang nhỏ: /linh-vuc/{industryDraft.slug}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {adminIndustries.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteIndustry(industryDraft.id)}
                        disabled={saving}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Xóa</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleSaveIndustry}
                      disabled={saving}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-neutral-950 hover:bg-blue-700 rounded-xl transition-colors cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>{saving ? 'Đang lưu...' : 'Lưu ngành nghề'}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-neutral-800">Tên hiển thị đầy đủ</label>
                    <input
                      type="text"
                      value={industryDraft.title}
                      onChange={(e) => setIndustryDraft({ ...industryDraft, title: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-neutral-800">Tên ngắn trên tab điều hướng</label>
                    <input
                      type="text"
                      value={industryDraft.shortName}
                      onChange={(e) => setIndustryDraft({ ...industryDraft, shortName: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-neutral-800">Danh mục</label>
                    <input
                      type="text"
                      value={industryDraft.category}
                      onChange={(e) => setIndustryDraft({ ...industryDraft, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-neutral-800">Thứ tự</label>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={industryDraft.order}
                        onChange={(e) =>
                          setIndustryDraft({ ...industryDraft, order: Number(e.target.value) || 1 })
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg tabular-nums focus:bg-white focus:border-blue-700 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-neutral-800">Hiển thị công khai</label>
                      <button
                        type="button"
                        onClick={() =>
                          setIndustryDraft({
                            ...industryDraft,
                            isPublished: !industryDraft.isPublished,
                          })
                        }
                        className={`w-full py-2.5 px-3 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                          industryDraft.isPublished
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : 'bg-neutral-100 border-neutral-200 text-neutral-600'
                        }`}
                      >
                        {industryDraft.isPublished ? 'Đang hiển thị' : 'Đang ẩn'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* External Website Link Configuration */}
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-3">
                  <div className="space-y-1">
                    <label className="block text-sm font-semibold text-neutral-900">
                      Link trang web riêng của ngành (tùy chọn)
                    </label>
                    <p className="text-xs text-neutral-600">
                      Nếu ngành này đã có website riêng, nhập URL vào đây để hiển thị nút truy cập hoặc chuyển hướng trực tiếp.
                    </p>
                  </div>
                  <input
                    type="url"
                    value={industryDraft.externalUrl || ''}
                    onChange={(e) =>
                      setIndustryDraft({ ...industryDraft, externalUrl: e.target.value })
                    }
                    placeholder="https://website-rieng-cua-nganh.vn"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-200 rounded-lg focus:border-blue-700 focus:outline-none"
                  />
                  <label className="inline-flex items-center gap-2.5 text-sm text-neutral-800 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={industryDraft.openExternalDirectly}
                      onChange={(e) =>
                        setIndustryDraft({
                          ...industryDraft,
                          openExternalDirectly: e.target.checked,
                        })
                      }
                      className="w-4 h-4 accent-blue-700 rounded"
                    />
                    <span>Mở thẳng website ngoài khi người dùng bấm vào thẻ/tab ngành này</span>
                  </label>
                </div>

                {/* Image URL + Studio Preset Picker */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-neutral-800">
                    Hình ảnh đại diện (URL hoặc chọn ảnh mẫu)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="sm:col-span-4 h-28 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100">
                      <ResilientImage
                        src={industryDraft.imageUrl}
                        alt={industryDraft.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-8 space-y-2.5">
                      <input
                        type="text"
                        value={industryDraft.imageUrl}
                        onChange={(e) =>
                          setIndustryDraft({ ...industryDraft, imageUrl: e.target.value })
                        }
                        placeholder="https://... hoặc /src/assets/images/..."
                        className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                      />
                      <select
                        value=""
                        onChange={(e) => {
                          if (e.target.value) {
                            setIndustryDraft({ ...industryDraft, imageUrl: e.target.value });
                          }
                        }}
                        className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-lg text-neutral-700 focus:border-blue-700 focus:outline-none"
                      >
                        <option value="">Chọn nhanh từ bộ ảnh Studio có sẵn...</option>
                        {STUDIO_IMAGE_PRESETS.map((preset) => (
                          <option key={preset.url} value={preset.url}>
                            {preset.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-neutral-800">Câu định vị (Tagline)</label>
                  <input
                    type="text"
                    value={industryDraft.tagline}
                    onChange={(e) => setIndustryDraft({ ...industryDraft, tagline: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-neutral-800">Tóm tắt trên trang chủ</label>
                  <textarea
                    rows={2}
                    value={industryDraft.summary}
                    onChange={(e) => setIndustryDraft({ ...industryDraft, summary: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-neutral-800">Nội dung trang chi tiết</label>
                  <textarea
                    rows={5}
                    value={industryDraft.description}
                    onChange={(e) =>
                      setIndustryDraft({ ...industryDraft, description: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-neutral-800">
                    Các điểm nổi bật (mỗi dòng 1 ý, tối đa 8 dòng)
                  </label>
                  <textarea
                    rows={4}
                    value={industryDraft.highlights.join('\n')}
                    onChange={(e) =>
                      setIndustryDraft({
                        ...industryDraft,
                        highlights: e.target.value.split('\n').slice(0, 8),
                      })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-neutral-100">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-neutral-800">SEO Title trang ngành</label>
                    <input
                      type="text"
                      value={industryDraft.seoTitle}
                      onChange={(e) =>
                        setIndustryDraft({ ...industryDraft, seoTitle: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-neutral-800">Nút kêu gọi hành động (CTA)</label>
                    <input
                      type="text"
                      value={industryDraft.ctaLabel}
                      onChange={(e) =>
                        setIndustryDraft({ ...industryDraft, ctaLabel: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: BRAND PROFILE */}
        {activeTab === 'brand' && (
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-neutral-100">
              <div>
                <h2 className="font-display text-xl font-bold text-neutral-950">
                  Thông tin thương hiệu cá nhân &amp; liên hệ
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Cập nhật tên thương hiệu, ảnh đại diện, câu chuyện cá nhân và thông tin liên hệ.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSaveBrandOrDomain('Đã lưu thông tin thương hiệu cá nhân.')}
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-neutral-950 hover:bg-blue-700 rounded-xl transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Đang lưu...' : 'Lưu thông tin'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-neutral-800">Tên thương hiệu / Họ tên</label>
                <input
                  type="text"
                  value={brandDraft.brandName}
                  onChange={(e) => setBrandDraft({ ...brandDraft, brandName: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-neutral-800">Vai trò / Chức danh</label>
                <input
                  type="text"
                  value={brandDraft.brandRole}
                  onChange={(e) => setBrandDraft({ ...brandDraft, brandRole: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-neutral-800">Tiêu đề chính trang chủ (Hero Headline)</label>
              <input
                type="text"
                value={brandDraft.heroHeadline}
                onChange={(e) => setBrandDraft({ ...brandDraft, heroHeadline: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-neutral-800">Mô tả dưới tiêu đề chính</label>
              <textarea
                rows={3}
                value={brandDraft.heroSubheadline}
                onChange={(e) => setBrandDraft({ ...brandDraft, heroSubheadline: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-neutral-800">Ảnh chân dung thương hiệu</label>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-3 h-28 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100">
                  <ResilientImage
                    src={brandDraft.heroImageUrl}
                    alt={brandDraft.brandName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-9 space-y-2.5">
                  <input
                    type="text"
                    value={brandDraft.heroImageUrl}
                    onChange={(e) => setBrandDraft({ ...brandDraft, heroImageUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                  <select
                    value=""
                    onChange={(e) => {
                      if (e.target.value) {
                        setBrandDraft({ ...brandDraft, heroImageUrl: e.target.value });
                      }
                    }}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-lg text-neutral-700"
                  >
                    <option value="">Chọn nhanh từ bộ ảnh Studio...</option>
                    {STUDIO_IMAGE_PRESETS.map((preset) => (
                      <option key={preset.url} value={preset.url}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2 border-t border-neutral-100">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-neutral-800">Số điện thoại / Hotline</label>
                <input
                  type="text"
                  value={brandDraft.contactPhone}
                  onChange={(e) => setBrandDraft({ ...brandDraft, contactPhone: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg tabular-nums focus:bg-white focus:border-blue-700 focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-neutral-800">Email liên hệ</label>
                <input
                  type="email"
                  value={brandDraft.contactEmail}
                  onChange={(e) => setBrandDraft({ ...brandDraft, contactEmail: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-neutral-800">Địa chỉ / Khu vực</label>
                <input
                  type="text"
                  value={brandDraft.contactAddress}
                  onChange={(e) => setBrandDraft({ ...brandDraft, contactAddress: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-neutral-800">Tiêu đề phần Giới thiệu</label>
              <input
                type="text"
                value={brandDraft.aboutTitle}
                onChange={(e) => setBrandDraft({ ...brandDraft, aboutTitle: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-neutral-800">Nội dung Giới thiệu triết lý làm việc</label>
              <textarea
                rows={4}
                value={brandDraft.aboutBio}
                onChange={(e) => setBrandDraft({ ...brandDraft, aboutBio: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* TAB 3: LEADS CRM */}
        {activeTab === 'leads' && (
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-neutral-950">
                    Danh sách khách hàng tiềm năng
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Dữ liệu được lưu trực tiếp từ biểu mẫu đăng ký tư vấn trên các trang.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => loadAdminResources()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Làm mới</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={filteredLeads.length === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-neutral-950 hover:bg-blue-700 disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải CSV</span>
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 justify-between">
              <div className="flex items-center gap-1.5 flex-wrap">
                {(['all', 'new', 'contacted', 'qualified', 'archived'] as const).map((statusKey) => (
                  <button
                    key={statusKey}
                    type="button"
                    onClick={() => setLeadFilter(statusKey)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      leadFilter === statusKey
                        ? 'bg-blue-700 text-white'
                        : 'bg-neutral-100 text-neutral-700 hover:bg-blue-50 hover:text-blue-700'
                    }`}
                  >
                    {statusKey === 'all' ? 'Tất cả' : STATUS_LABELS[statusKey]}
                  </button>
                ))}
              </div>

              <input
                type="search"
                value={leadSearch}
                onChange={(e) => setLeadSearch(e.target.value)}
                placeholder="Tìm theo tên, SĐT hoặc ngành..."
                className="sm:w-64 px-3.5 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
              />
            </div>

            {filteredLeads.length === 0 ? (
              <div className="py-12 text-center border border-dashed border-neutral-200 rounded-xl space-y-2">
                <p className="text-sm font-medium text-neutral-700">Chưa có khách hàng nào trong mục này</p>
                <p className="text-xs text-neutral-500">
                  Khi khách hàng điền biểu mẫu liên hệ ở trang chủ hoặc trang chi tiết ngành, thông tin sẽ xuất hiện tại đây.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="p-5 rounded-xl border border-neutral-200 bg-neutral-50/70 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="font-bold text-neutral-950">{lead.fullName}</span>
                          <span className="text-neutral-300" aria-hidden="true">·</span>
                          <span className="font-mono font-medium text-blue-700 tabular-nums">
                            {lead.phone}
                          </span>
                          {lead.email && (
                            <>
                              <span className="text-neutral-300" aria-hidden="true">·</span>
                              <span className="text-neutral-600">{lead.email}</span>
                            </>
                          )}
                        </div>
                        <p className="text-xs text-neutral-500">
                          Quan tâm: <span className="font-medium text-neutral-800">{lead.industryTitle}</span>
                          {lead.createdAt && (
                            <>
                              <span className="mx-1.5" aria-hidden="true">·</span>
                              <span>{new Date(lead.createdAt).toLocaleString('vi-VN')}</span>
                            </>
                          )}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            handleUpdateLead(
                              lead.id,
                              e.target.value as LeadStatus,
                              lead.notes || '',
                            )
                          }
                          className="px-3 py-1.5 text-xs font-medium bg-white border border-neutral-200 rounded-lg text-neutral-800 focus:border-blue-700 focus:outline-none"
                        >
                          {Object.entries(STATUS_LABELS).map(([val, label]) => (
                            <option key={val} value={val}>
                              {label}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => handleDeleteLead(lead.id)}
                          aria-label="Xóa liên hệ"
                          className="p-2 text-neutral-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {lead.message && (
                      <p className="text-sm text-neutral-700 bg-white border border-neutral-200/80 rounded-lg px-3.5 py-2.5">
                        {lead.message}
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        defaultValue={lead.notes || ''}
                        onBlur={(e) => {
                          if (e.target.value !== (lead.notes || '')) {
                            void handleUpdateLead(lead.id, lead.status, e.target.value);
                          }
                        }}
                        placeholder="Ghi chú nội bộ (tự lưu khi rời ô nhập)..."
                        className="flex-1 px-3 py-2 text-xs bg-white border border-neutral-200 rounded-lg focus:border-blue-700 focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: DOMAIN, SSL, SEO & ANALYTICS */}
        {activeTab === 'domain_seo' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Custom Domain & Automatic SSL Card */}
            <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-neutral-950">
                      Tên miền riêng &amp; Bảo mật SSL
                    </h2>
                    <p className="text-xs text-neutral-500">
                      Cấu hình tên miền thương hiệu và kiểm tra DNS / HTTPS tự động.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-neutral-800">
                    Tên miền riêng của bạn
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={brandDraft.customDomain || ''}
                      onChange={(e) =>
                        setBrandDraft({
                          ...brandDraft,
                          customDomain: e.target.value,
                          domainVerified: false,
                        })
                      }
                      placeholder="minhkhang.vn"
                      className="flex-1 px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg font-mono focus:bg-white focus:border-blue-700 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleVerifyDomainDns}
                      disabled={checkingDns}
                      className="px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {checkingDns ? 'Đang kiểm tra...' : 'Kiểm tra DNS & SSL'}
                    </button>
                  </div>
                </div>

                <label className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-neutral-950">
                        Bảo mật SSL tự động (Let&apos;s Encrypt / Managed TLS)
                      </p>
                      <p className="text-xs text-neutral-500">
                        Tự động chuyển hướng HTTP sang HTTPS và cấp chứng chỉ khi DNS trỏ thành công.
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={brandDraft.autoSslEnabled}
                    onChange={(e) =>
                      setBrandDraft({ ...brandDraft, autoSslEnabled: e.target.checked })
                    }
                    className="w-4 h-4 accent-blue-700"
                  />
                </label>

                {/* DNS Records Table */}
                <div className="space-y-2.5 pt-2">
                  <p className="text-xs font-semibold text-neutral-700">
                    Thông số trỏ DNS tại nhà cung cấp tên miền:
                  </p>
                  <div className="border border-neutral-200 rounded-xl overflow-hidden text-xs">
                    <div className="grid grid-cols-12 bg-neutral-50 px-3.5 py-2 font-semibold text-neutral-600 border-b border-neutral-200">
                      <span className="col-span-2">Loại</span>
                      <span className="col-span-3">Host</span>
                      <span className="col-span-7">Giá trị trỏ về</span>
                    </div>
                    <div className="grid grid-cols-12 items-center px-3.5 py-2.5 border-b border-neutral-100 font-mono">
                      <span className="col-span-2 font-semibold text-neutral-900">CNAME</span>
                      <span className="col-span-3 text-neutral-700">www</span>
                      <div className="col-span-7 flex items-center justify-between gap-2">
                        <span className="truncate text-neutral-800">{hostTarget}</span>
                        <button
                          type="button"
                          onClick={() => handleCopyText('cname', hostTarget)}
                          className="p-1 text-neutral-500 hover:text-blue-700 cursor-pointer shrink-0"
                          aria-label="Sao chép CNAME"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-12 items-center px-3.5 py-2.5 font-mono">
                      <span className="col-span-2 font-semibold text-neutral-900">TXT</span>
                      <span className="col-span-3 text-neutral-700">@</span>
                      <div className="col-span-7 flex items-center justify-between gap-2">
                        <span className="truncate text-neutral-800">
                          site-verify={brandDraft.brandName.toLowerCase().replace(/\s+/g, '-')}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(
                              'txt',
                              `site-verify=${brandDraft.brandName.toLowerCase().replace(/\s+/g, '-')}`,
                            )
                          }
                          className="p-1 text-neutral-500 hover:text-blue-700 cursor-pointer shrink-0"
                          aria-label="Sao chép TXT"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                  {copiedKey && (
                    <p className="text-xs text-emerald-700">Đã sao chép bản ghi vào bộ nhớ tạm.</p>
                  )}
                </div>

                {dnsCheckResult && (
                  <div
                    className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                      dnsCheckResult.hasRecords
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}
                  >
                    <p className="font-semibold">
                      Kết quả kiểm tra thực tế cho {dnsCheckResult.checkedDomain}:
                    </p>
                    <p>
                      {dnsCheckResult.hasRecords
                        ? `Đã phát hiện bản ghi DNS: ${dnsCheckResult.records.join(' | ')}`
                        : 'Chưa tìm thấy bản ghi A hoặc CNAME công khai cho tên miền này.'}
                    </p>
                    <p>
                      Giao thức kết nối hiện tại: {dnsCheckResult.httpsActive ? 'HTTPS (SSL đang bật)' : 'HTTP'}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => handleSaveBrandOrDomain('Đã lưu cấu hình tên miền & SSL.')}
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-neutral-950 hover:bg-blue-700 rounded-xl transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Lưu cấu hình tên miền</span>
                </button>
              </div>
            </div>

            {/* Google Analytics 4 & Default SEO Card */}
            <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-neutral-100">
                <h2 className="font-display text-xl font-bold text-neutral-950">
                  Google Analytics &amp; Tối ưu SEO
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Theo dõi lượt truy cập thực tế và tùy chỉnh hiển thị trên kết quả tìm kiếm Google.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-neutral-800">
                    Google Analytics 4 Measurement ID
                  </label>
                  <input
                    type="text"
                    value={brandDraft.gaMeasurementId || ''}
                    onChange={(e) =>
                      setBrandDraft({ ...brandDraft, gaMeasurementId: e.target.value })
                    }
                    placeholder="G-XXXXXXXXXX"
                    className="w-full px-3.5 py-2.5 text-sm font-mono bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                  <p className="text-xs text-neutral-500">
                    Khi nhập mã hợp lệ (bắt đầu bằng G-), hệ thống tự động nạp gtag.js và ghi nhận lượt xem từng trang ngành nghề cũng như sự kiện gửi form khách hàng.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <label className="font-medium text-neutral-800">SEO Title mặc định</label>
                    <span className="text-xs font-mono tabular-nums text-neutral-500">
                      {brandDraft.seoTitle.length}/120
                    </span>
                  </div>
                  <input
                    type="text"
                    value={brandDraft.seoTitle}
                    onChange={(e) => setBrandDraft({ ...brandDraft, seoTitle: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <label className="font-medium text-neutral-800">SEO Meta Description</label>
                    <span className="text-xs font-mono tabular-nums text-neutral-500">
                      {brandDraft.seoDescription.length}/320
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    value={brandDraft.seoDescription}
                    onChange={(e) =>
                      setBrandDraft({ ...brandDraft, seoDescription: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                </div>

                {/* Live Google Search Snippet Preview */}
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                  <p className="text-xs text-neutral-500">Xem trước kết quả tìm kiếm Google:</p>
                  <p className="text-xs text-emerald-800 truncate">
                    https://{brandDraft.customDomain || hostTarget}
                  </p>
                  <p className="text-base font-medium text-blue-800 leading-snug">
                    {brandDraft.seoTitle}
                  </p>
                  <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                    {brandDraft.seoDescription}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleSaveBrandOrDomain('Đã lưu cấu hình Google Analytics & SEO.')
                  }
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-neutral-950 hover:bg-blue-700 rounded-xl transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Lưu SEO &amp; Analytics</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.section>
  );
}
