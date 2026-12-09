import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HUNG_SELECTED_PHOTOS } from '../data/defaultContent';
import type { SiteSettings } from '../types';
import { ResilientImage } from './ResilientImage';

interface PersonalStorySectionProps {
  settings: SiteSettings;
  onScrollToLead: () => void;
}

const STORY_CHAPTERS = [
  {
    id: 'khoi-nguon-2013',
    tabLabel: '01. Doanh nhân 2013 & Biến cố sức khỏe',
    kicker: 'Chương 01 · Trước khi đến với Fit House 24',
    title: 'Hơn 10 năm phân phối Haohsing cho nhà máy, bệnh viện và những cảnh báo sức khỏe',
    body: [
      'Là một doanh nhân, từ năm 2013 đến nay tôi tập trung kinh doanh phân phối Máy lọc nóng lạnh Haohsing cho các nhà máy, xí nghiệp và bệnh viện. Tính chất công việc áp lực, lịch trình thất thường và tiếp khách liên tục dần khiến tôi gặp vấn đề nghiêm trọng về thừa cân và béo bụng, kèm theo chứng trào ngược dạ dày.',
      'Mỗi ngày trôi qua với cơ thể nặng nề, mệt mỏi kéo dài khiến tôi trở nên hay cáu gắt với những người xung quanh. Khi đó, tôi nhận ra nếu không thay đổi từ gốc rễ sức khỏe của chính mình, mọi nỗ lực công việc đều sẽ bị bào mòn.',
    ],
    quote:
      '“Bước ngoặt đến khi tôi được người chị gái giới thiệu giải pháp từ Fit House 24 — nơi giúp tôi bắt đầu lại từ thói quen ăn uống và vận động đúng cách.”',
    photos: [
      {
        src: HUNG_SELECTED_PHOTOS.showroomSuit,
        caption: 'Hành trình kinh doanh phân phối thiết bị chuyên nghiệp từ năm 2013',
      },
      {
        src: HUNG_SELECTED_PHOTOS.atvAdventure,
        caption: 'Tìm lại tinh thần năng động và sẵn sàng thử thách mới',
      },
      {
        src: HUNG_SELECTED_PHOTOS.bridgeRun,
        caption: 'Tập luyện kỷ luật mỗi sáng để đẩy lùi mệt mỏi và trào ngược',
      },
    ],
  },
  {
    id: 'thay-doi-gia-dinh',
    tabLabel: '02. Giảm 10kg & Hạnh phúc gia đình',
    kicker: 'Chương 02 · Kết quả -10 kg và -12 cm vòng eo',
    title: 'Thoát khỏi mệt mỏi để làm điều mình thích và giúp cả gia đình khỏe mạnh vượt trội',
    body: [
      'Kiên trì đồng hành cùng giải pháp từ Fit House 24, tôi đã giảm được 10 kg và 12 cm vòng eo. Chứng trào ngược và cảm giác uể oải, cáu gắt trước đây biến mất, nhường chỗ cho nguồn năng lượng dồi dào để làm tốt công việc lẫn những hoạt động thể thao tôi yêu thích.',
      'Điều làm tôi tự hào nhất là kiến thức học được tại Fit House 24 không chỉ giúp riêng bản thân, mà còn giúp cả gia đình tôi thay đổi thói quen sống. Nhìn vợ và con trai cùng chạy về đích, gia đình tôi hạnh phúc và có sức khỏe vượt trội hơn hẳn so với 1 năm trước, lại chủ động thêm dòng tiền và quỹ thời gian bên nhau.',
    ],
    quote:
      '“Hạnh phúc lớn nhất không chỉ là giảm được 10kg cho riêng mình, mà là thấy cả gia đình cùng khỏe mạnh và vui vẻ trên đường chạy mỗi cuối tuần.”',
    photos: [
      {
        src: HUNG_SELECTED_PHOTOS.familyFinish,
        caption: 'Cùng vợ và con trai nắm tay về đích giải chạy gia đình',
      },
      {
        src: HUNG_SELECTED_PHOTOS.rainMarathon,
        caption: 'Hai vợ chồng cùng nhau hoàn thành đường chạy marathon dưới mưa',
      },
      {
        src: HUNG_SELECTED_PHOTOS.coastalTravel,
        caption: 'Quỹ thời gian chất lượng và bình yên bên gia đình',
      },
    ],
  },
  {
    id: 'hanh-trinh-coach',
    tabLabel: '03. Học tập Singapore & Coach Fit House 24',
    kicker: 'Chương 03 · Giá trị lớn hơn 2% thu nhập khởi đầu',
    title: 'Sắp xếp thời gian học tập tại Singapore và lựa chọn lan tỏa sức khỏe',
    body: [
      'Song song với công việc kinh doanh máy lọc nước Haohsing, loa đài âm thanh, đào tạo Facebook Ads và sim phong thủy, tôi chủ động sắp xếp thời gian học tập nghiêm túc tại Singapore cũng như nhiều chương trình đào tạo trong nước để chính thức trở thành Coach tại Fit House 24.',
      'Có người hỏi vì sao tôi vẫn chọn gắn bó với vai trò Coach dù thu nhập ban đầu từ đây chỉ chiếm 2% tổng thu nhập khi khởi đầu cùng Fit House 24. Câu trả lời rất đơn giản: giá trị mà hành trình này mang lại không chỉ là tiền bạc, mà là sức khỏe, trải nghiệm sống và hạnh phúc gia đình. Tôi luôn biết ơn những người đã giúp đỡ mình trên chặng đường này.',
    ],
    quote:
      '“Nếu bạn muốn nghe về hành trình của tôi — từ một doanh nhân mệt mỏi vì thừa cân đến khi lấy lại sức khỏe và hạnh phúc gia đình — đừng ngại kết nối.”',
    photos: [
      {
        src: HUNG_SELECTED_PHOTOS.singaporeExpo,
        caption: 'Học tập và giao lưu quốc tế tại Singapore Expo cùng cờ Tổ quốc',
      },
      {
        src: HUNG_SELECTED_PHOTOS.bridgeRun,
        caption: 'Duy trì phong độ thể lực và năng lượng tích cực mỗi ngày',
      },
      {
        src: HUNG_SELECTED_PHOTOS.showroomSuit,
        caption: 'Song hành công việc kinh doanh và sứ mệnh Coach sức khỏe',
      },
    ],
  },
];

export function PersonalStorySection({
  settings,
  onScrollToLead,
}: PersonalStorySectionProps) {
  const [activeChapterId, setActiveChapterId] = useState(STORY_CHAPTERS[0].id);
  const activeChapter =
    STORY_CHAPTERS.find((c) => c.id === activeChapterId) || STORY_CHAPTERS[0];

  return (
    <section
      id="about-brand"
      className="py-16 lg:py-24 border-t border-blue-950/30 bg-[#081A4B] text-white"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Article Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-white/15">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-sm font-semibold text-amber-400">
              Câu chuyện thật của {settings.brandName}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              {settings.aboutTitle}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              {settings.aboutBio}
            </p>
          </div>
        </div>

        {/* Real Journey Milestones Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-white/15">
          <div className="space-y-1">
            <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
              Từ 2013
            </p>
            <p className="text-xs sm:text-sm text-blue-100">
              Phân phối Haohsing cho nhà máy, bệnh viện
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
              -10 kg
            </p>
            <p className="text-xs sm:text-sm text-blue-100">
              Cân nặng giảm thực tế cùng Fit House 24
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
              -12 cm
            </p>
            <p className="text-xs sm:text-sm text-blue-100">
              Vòng eo thu gọn, cải thiện trào ngược
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
              Singapore
            </p>
            <p className="text-xs sm:text-sm text-blue-100">
              Học tập &amp; trở thành Coach Fit House 24
            </p>
          </div>
        </div>

        {/* Interactive Chapter Tabs (vivid hover highlight) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {STORY_CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => setActiveChapterId(chapter.id)}
                className={`px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-amber-400 text-neutral-950 border-amber-400'
                    : 'bg-white/10 text-white border-white/20 hover:bg-amber-400 hover:text-neutral-950 hover:border-amber-400'
                }`}
              >
                {chapter.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Selected Chapter Story + Curated 1:1 Photo Strip (renders at native 206px crispness) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-amber-400">{activeChapter.kicker}</p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              {activeChapter.title}
            </h3>
            <div className="space-y-4 text-base text-blue-100 leading-relaxed tracking-wide">
              {activeChapter.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="p-4 sm:p-5 rounded-xl bg-white/10 border border-white/15 text-sm text-white leading-relaxed italic">
              {activeChapter.quote}
            </blockquote>

            <div className="pt-2">
              <button
                type="button"
                onClick={onScrollToLead}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-amber-400 text-neutral-950 hover:bg-white transition-colors duration-150 cursor-pointer"
              >
                <span>Trò chuyện cùng {settings.brandName}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {activeChapter.photos.map((photo, idx) => (
                <figure
                  key={`${activeChapter.id}-${idx}`}
                  className="bg-white border border-white/20 rounded-2xl overflow-hidden flex flex-col shadow-lg"
                >
                  <div className="aspect-square w-full bg-neutral-100 overflow-hidden">
                    <ResilientImage
                      src={photo.src}
                      alt={photo.caption}
                      className="w-full h-full object-cover"
                      fallbackLabel={photo.caption}
                    />
                  </div>
                  <figcaption className="p-3.5 text-xs font-medium text-neutral-800 leading-snug">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
