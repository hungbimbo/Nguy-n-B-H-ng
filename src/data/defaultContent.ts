import type { IndustryItem, SiteSettings } from '../types';

export const HUNG_SELECTED_PHOTOS = {
  showroomSuit: '/assets/aistudio/image_993f9755.png',
  singaporeExpo: '/assets/aistudio/image_71805f60.png',
  bridgeRun: '/assets/aistudio/image_7f48a3c6.png',
  familyFinish: '/assets/aistudio/image_8e42f7b5.png',
  rainMarathon: '/assets/aistudio/image_dbd2ddea.png',
  coastalTravel: '/assets/aistudio/image_66fc588f.png',
  atvAdventure: '/assets/aistudio/image_686fe536.png',
};

export const STUDIO_IMAGE_PRESETS = [
  {
    label: 'Nguyễn Bá Hưng — Showroom CA Sound (Vest)',
    url: '/assets/aistudio/image_993f9755.png',
  },
  {
    label: 'Nguyễn Bá Hưng — Singapore Expo',
    url: '/assets/aistudio/image_71805f60.png',
  },
  {
    label: 'Nguyễn Bá Hưng — Chạy bộ buổi sáng',
    url: '/assets/aistudio/image_7f48a3c6.png',
  },
  {
    label: 'Nguyễn Bá Hưng — Chạy cùng gia đình',
    url: '/assets/aistudio/image_8e42f7b5.png',
  },
  {
    label: 'Nguyễn Bá Hưng — Marathon vượt mưa',
    url: '/assets/aistudio/image_dbd2ddea.png',
  },
  {
    label: 'Fit House 24 — Phòng tập & Coaching',
    url: '/src/assets/images/industry_fit_house_24_1796800884928.jpg',
  },
  {
    label: 'Haohsing — Máy lọc nước nóng lạnh',
    url: '/src/assets/images/industry_haohsing_water_1796800884405.jpg',
  },
  {
    label: 'Âm thanh — Loa đài Hi-Fi Showroom',
    url: '/src/assets/images/industry_audio_speakers_1796800886494.jpg',
  },
  {
    label: 'Facebook Ads — Đào tạo thực chiến',
    url: '/src/assets/images/industry_facebook_ads_1796800885697.jpg',
  },
  {
    label: 'Sim số đẹp — Phong thủy doanh nhân',
    url: '/src/assets/images/industry_sim_phong_thuy_1796800885150.jpg',
  },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: 'Nguyễn Bá Hưng',
  brandRole: 'Doanh Nhân Haohsing từ 2013 · Coach Fit House 24 · Âm Thanh · Facebook Ads · Sim Phong Thủy',
  heroHeadline:
    'Năm tôi 20 tuổi không ai nói với tôi những điều này. Hành trình khởi nghiệp từ 2013 đến nay. Câu chuyện không ngắn nhưng không quá dài. Biết đâu đó có thể giúp bạn 1 điều gì đó trên con đường khởi nghiệp, hy vọng câu chuyện của tôi mang lại giá trị cho bạn. Còn nữa.....',
  heroSubheadline:
    'Tôi là Nguyễn Bá Hưng. Hơn 10 năm phân phối máy lọc nóng lạnh Haohsing cho nhà máy, xí nghiệp, bệnh viện, tôi từng thừa cân, trào ngược và kiệt sức — trước khi tìm lại sức khỏe, hạnh phúc gia đình cùng Fit House 24 và mở rộng 5 lĩnh vực giá trị.',
  heroImageUrl: '/assets/aistudio/image_993f9755.png',
  aboutTitle: 'Đây là câu chuyện của tôi và hành trình từ 2013-2026',
  aboutBio:
    'Từ năm 2013, tôi tập trung phân phối máy lọc nước nóng lạnh Haohsing cho nhà máy, xí nghiệp và bệnh viện. Áp lực công việc từng khiến tôi thừa cân, béo bụng, trào ngược dạ dày và hay cáu gắt. Nhờ chị gái giới thiệu giải pháp từ Fit House 24, tôi giảm 10kg và 12cm vòng eo, lấy lại năng lượng cho bản thân và giúp cả gia đình khỏe mạnh vượt trội. Sau quá trình học tập tại Singapore và trong nước, tôi chọn trở thành Coach Fit House 24 — bởi giá trị lớn nhất không chỉ nằm ở con số thu nhập, mà là sức khỏe, trải nghiệm và hạnh phúc lan tỏa.',
  contactPhone: '0966 474 225 - 0975 254 225',
  contactEmail: 'haohsingvietnam@gmail.com',
  contactAddress: 'Việt Nam · Tư vấn & giao hàng toàn quốc',
  zaloUrl: 'https://zalo.me',
  facebookUrl: 'https://facebook.com',
  customDomain: '',
  autoSslEnabled: true,
  domainVerified: false,
  gaMeasurementId: '',
  seoTitle: 'Nguyễn Bá Hưng – Câu Chuyện Thật & 5 Lĩnh Vực Kinh Doanh',
  seoDescription:
    'Câu chuyện thật của doanh nhân Nguyễn Bá Hưng: phân phối máy lọc Haohsing từ 2013, giảm 10kg & 12cm vòng eo tại Fit House 24, âm thanh, Facebook Ads và sim phong thủy.',
};

export const DEFAULT_INDUSTRIES: IndustryItem[] = [
  {
    id: 'fit-house-24',
    slug: 'fit-house-24',
    order: 1,
    title: 'Coach tại Fit House 24',
    shortName: 'Fit House 24',
    category: 'Sức khỏe & Huấn luyện',
    tagline: 'Chính tôi đã giảm 10kg, 12cm vòng eo và thoát khỏi mệt mỏi, trào ngược — giờ đây tôi đồng hành cùng bạn.',
    summary:
      'Giải pháp dinh dưỡng và vận động khoa học giúp người bận rộn giảm mỡ bụng, cải thiện sức khỏe tiêu hóa và lan tỏa thói quen sống khỏe tới cả gia đình.',
    description:
      'Trước khi đến với Fit House 24, do tính chất công việc kinh doanh bận rộn từ năm 2013, tôi từng rơi vào tình trạng thừa cân, béo bụng, trào ngược, cơ thể luôn mệt mỏi và dễ cáu gắt với những người xung quanh.\n\nNhờ người chị giới thiệu giải pháp từ Fit House 24, tôi kiên trì áp dụng và giảm được 10kg cùng 12cm vòng eo. Không chỉ các vấn đề sức khỏe trước đây được cải thiện rõ rệt, tôi còn áp dụng kiến thức học được để giúp cả gia đình khỏe mạnh và hạnh phúc hơn hẳn so với 1 năm trước.\n\nSau hành trình tự sắp xếp thời gian học tập tại Singapore và nhiều địa điểm trong nước, tôi quyết định trở thành Coach tại Fit House 24 — dù thu nhập ban đầu chỉ chiếm 2%, nhưng giá trị mang lại về sức khỏe, trải nghiệm và hạnh phúc là điều không tiền bạc nào đong đếm được. Nếu bạn muốn nghe về hành trình của tôi, đừng ngại kết nối.',
    imageUrl: '/src/assets/images/industry_fit_house_24_1796800884928.jpg',
    externalUrl: '',
    openExternalDirectly: false,
    ctaLabel: 'Nghe chia sẻ & đánh giá thể trạng',
    highlights: [
      'Đồng hành trực tiếp từ trải nghiệm thật: giảm 10kg và 12cm vòng eo',
      'Xây dựng thực đơn cân bằng hỗ trợ giảm mỡ bụng và cải thiện trào ngược',
      'Hướng dẫn cách lan tỏa thói quen dinh dưỡng khỏe mạnh cho cả gia đình',
      'Kèm sát linh hoạt cho chủ doanh nghiệp và người bận rộn công việc',
    ],
    metrics: [
      { value: '-10 kg', label: 'Kết quả trải nghiệm thật' },
      { value: '-12 cm', label: 'Giảm vòng eo thực tế' },
      { value: 'Singapore', label: 'Đào tạo & học tập quốc tế' },
    ],
    seoTitle: 'Coach tại Fit House 24 – Câu chuyện giảm 10kg của Nguyễn Bá Hưng',
    seoDescription:
      'Hành trình giảm 10kg và 12cm vòng eo, cải thiện trào ngược và giúp gia đình khỏe mạnh cùng Coach Nguyễn Bá Hưng tại Fit House 24.',
    isPublished: true,
  },
  {
    id: 'haohsing',
    slug: 'haohsing',
    order: 2,
    title: 'Phân Phối Máy Lọc Nóng Lạnh Haohsing',
    shortName: 'Máy lọc Haohsing',
    category: 'Thiết bị lọc nước B2B',
    tagline: 'Hơn 13 năm kinh nghiệm từ 2013 phân phối máy lọc nước nóng lạnh Haohsing cho nhà máy, xí nghiệp và bệnh viện.',
    summary:
      'Chuyên cung cấp, lắp đặt và bảo trì hệ thống máy lọc nóng lạnh công suất lớn Haohsing phục vụ công nhân viên tại nhà máy, xí nghiệp, bệnh viện và gia đình.',
    description:
      'Từ năm 2013 đến nay, phân phối máy lọc nước nóng lạnh Haohsing là nền tảng kinh doanh cốt lõi gắn liền với tên tuổi của tôi.\n\nChúng tôi am hiểu sâu sắc tiêu chuẩn nguồn nước uống trực tiếp cho môi trường có lưu lượng sử dụng lớn như nhà máy, xí nghiệp, khu công nghiệp, bệnh viện, trường học và văn phòng. Mỗi công trình đều được khảo sát kỹ công suất nóng – lạnh, nguồn nước đầu vào, lắp đặt đường ống chuẩn kỹ thuật và bảo trì thay lõi định kỳ đúng hẹn.',
    imageUrl: '/src/assets/images/industry_haohsing_water_1796800884405.jpg',
    externalUrl: '',
    openExternalDirectly: false,
    ctaLabel: 'Nhận báo giá dự án Haohsing',
    highlights: [
      'Kinh nghiệm triển khai thực tế từ năm 2013 cho nhà máy, xí nghiệp, bệnh viện',
      'Đầy đủ công suất từ máy gia đình đến cây lọc nóng lạnh công nghiệp đa vòi',
      'Hệ thống lọc RO chuẩn nước uống trực tiếp, bình chứa inox an toàn thực phẩm',
      'Bảo hành chính hãng, hợp đồng VAT đầy đủ và lịch bảo trì định kỳ tận nơi',
    ],
    metrics: [
      { value: 'Từ 2013', label: 'Kinh nghiệm phân phối' },
      { value: '500+', label: 'Nhà máy · Bệnh viện · Văn phòng' },
      { value: '24 giờ', label: 'Hỗ trợ kỹ thuật tận nơi' },
    ],
    seoTitle: 'Phân Phối Máy Lọc Nóng Lạnh Haohsing từ 2013 – Nguyễn Bá Hưng',
    seoDescription:
      'Phân phối máy lọc nước nóng lạnh Haohsing cho nhà máy, xí nghiệp, bệnh viện từ năm 2013. Báo giá dự án, lắp đặt và bảo trì chuyên nghiệp.',
    isPublished: true,
  },
  {
    id: 'loa-dai-am-thanh',
    slug: 'loa-dai-am-thanh',
    order: 3,
    title: 'Phân phối Loa Đài Âm Thanh',
    shortName: 'Loa đài âm thanh',
    category: 'Thiết bị âm thanh',
    tagline: 'Phối ghép hệ thống âm thanh trung thực cho phòng khách, quán cafe, hội trường và sự kiện.',
    summary:
      'Tư vấn giải pháp âm thanh đồng bộ tại showroom, phân phối loa nghe nhạc, dàn karaoke gia đình, âm thanh hội trường và thiết bị CA Sound chính hãng.',
    description:
      'Một hệ thống âm thanh hay không nằm ở thiết bị đắt tiền nhất mà ở sự phối ghép đúng không gian và mục đích sử dụng.\n\nChúng tôi trực tiếp phân phối các dòng loa đài chính hãng (trong đó có hệ thống âm thanh CA Sound) từ loa di động công suất lớn đến dàn karaoke gia đình, âm thanh quán cafe – nhà hàng và hội trường, đi kèm dịch vụ nghe thử thực tế tại showroom và cân chỉnh âm học chuẩn xác.',
    imageUrl: '/src/assets/images/industry_audio_speakers_1796800886494.jpg',
    externalUrl: '',
    openExternalDirectly: false,
    ctaLabel: 'Tư vấn cấu hình âm thanh',
    highlights: [
      'Phân phối loa nghe nhạc, loa kéo, vang số, micro và ampli chính hãng',
      'Khảo sát không gian và phối ghép cấu hình theo ngân sách',
      'Hỗ trợ lắp đặt, đi dây gọn gàng và cân chỉnh âm học tại chỗ',
      'Chế độ bảo hành minh bạch, hỗ trợ kỹ thuật nhanh chóng',
    ],
    metrics: [
      { value: '300+', label: 'Hệ thống bàn giao' },
      { value: '36 tháng', label: 'Bảo hành chính hãng' },
      { value: 'Showroom', label: 'Nghe thử trực tiếp' },
    ],
    seoTitle: 'Phân Phối Loa Đài Âm Thanh Chính Hãng – Nguyễn Bá Hưng',
    seoDescription:
      'Tư vấn, phân phối và lắp đặt loa đài âm thanh gia đình, karaoke, quán cafe và sự kiện. Nghe thử trực tiếp tại showroom.',
    isPublished: true,
  },
  {
    id: 'facebook-ads',
    slug: 'facebook-ads',
    order: 4,
    title: 'Đào tạo quảng cáo Facebook Ads',
    shortName: 'Facebook Ads',
    category: 'Đào tạo Marketing',
    tagline: 'Thực chiến chạy quảng cáo tối ưu chuyển đổi, kiểm soát chi phí và mở rộng doanh số bền vững.',
    summary:
      'Chương trình đào tạo cầm tay chỉ việc dành cho chủ doanh nghiệp, người bán hàng online và nhân sự marketing muốn tự chủ chiến dịch.',
    description:
      'Khóa đào tạo Facebook Ads được đúc kết từ kinh nghiệm triển khai ngân sách thực tế qua nhiều ngành hàng: thiết bị công nghiệp Haohsing, âm thanh, sức khỏe và bán lẻ.\n\nHọc viên được hướng dẫn trực tiếp trên tài khoản thật: từ cấu trúc chiến dịch tinh gọn, sản xuất nội dung quảng cáo thu hút đúng tệp khách, đọc và tối ưu chỉ số chi phí/tin nhắn, đến quy trình scale ngân sách an toàn.',
    imageUrl: '/src/assets/images/industry_facebook_ads_1796800885697.jpg',
    externalUrl: '',
    openExternalDirectly: false,
    ctaLabel: 'Nhận lộ trình khóa học Ads',
    highlights: [
      'Cầm tay chỉ việc 100% trên chiến dịch và sản phẩm thực tế',
      'Tư duy viết content & thiết kế creative giữ chân khách hàng',
      'Kỹ thuật đọc chỉ số, lọc tệp và tối ưu chi phí ra đơn',
      'Đồng hành giải đáp kỹ thuật trọn đời sau khóa học',
    ],
    metrics: [
      { value: '850+', label: 'Học viên & chủ shop' },
      { value: '100%', label: 'Thực hành dự án thật' },
      { value: 'Trọn đời', label: 'Hỗ trợ cập nhật' },
    ],
    seoTitle: 'Đào Tạo Quảng Cáo Facebook Ads Thực Chiến – Nguyễn Bá Hưng',
    seoDescription:
      'Khóa học quảng cáo Facebook Ads cầm tay chỉ việc cùng Nguyễn Bá Hưng. Tự chủ set camp, tối ưu chi phí và tăng trưởng doanh số.',
    isPublished: true,
  },
  {
    id: 'sim-phong-thuy',
    slug: 'sim-phong-thuy',
    order: 5,
    title: 'Sim số đẹp phong thủy',
    shortName: 'Sim phong thủy',
    category: 'Sim số & Phong thủy',
    tagline: 'Tuyển chọn sim số đẹp hợp bản mệnh, tăng dấu ấn uy tín cá nhân và hanh thông công việc.',
    summary:
      'Kho sim tam hoa, tứ quý, lộc phát, thần tài được phân tích kỹ theo Ngũ Hành – Bát Tự, sang tên chính chủ nhanh gọn toàn quốc.',
    description:
      'Số điện thoại đồng hành cùng mỗi cuộc giao dịch, đàm phán và kết nối đối tác hàng ngày. Một dãy số dễ nhớ, hài hòa âm dương – ngũ hành vừa giúp khẳng định sự chuyên nghiệp vừa mang lại tâm thế tự tin cho chủ sở hữu.\n\nChúng tôi cung cấp dịch vụ tra cứu sim hợp tuổi, hợp mệnh theo ngày giờ sinh, cam kết nguồn sim sạch và hỗ trợ đăng ký chính chủ trực tiếp trên hệ thống nhà mạng.',
    imageUrl: '/src/assets/images/industry_sim_phong_thuy_1796800885150.jpg',
    externalUrl: '',
    openExternalDirectly: false,
    ctaLabel: 'Tìm sim hợp mệnh ngay',
    highlights: [
      'Tư vấn chọn số theo Ngũ Hành, Bát Tự và mục tiêu kinh doanh',
      'Kho sim đa dạng: Lộc Phát, Thần Tài, Tiến Lên, Tam Hoa, Tứ Quý',
      'Giao sim tận nơi và sang tên chính chủ minh bạch trong 15 phút',
      'Cam kết giá niêm yết rõ ràng, bảo mật thông tin khách hàng',
    ],
    metrics: [
      { value: '2.000+', label: 'Số đẹp tuyển chọn' },
      { value: '15 phút', label: 'Sang tên chính chủ' },
      { value: '100%', label: 'Pháp lý nhà mạng' },
    ],
    seoTitle: 'Sim Số Đẹp Phong Thủy – Nguyễn Bá Hưng',
    seoDescription:
      'Kho sim số đẹp phong thủy tuyển chọn theo Ngũ Hành, hợp tuổi kinh doanh. Giao sim toàn quốc, đăng ký chính chủ nhanh chóng.',
    isPublished: true,
  },
];
