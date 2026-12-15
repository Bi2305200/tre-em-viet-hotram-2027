export const EVENT_INFO = {
  companyShort: 'CÔNG TY TRẺ EM VIỆT',
  companyFull: 'CÔNG TY TNHH SXTM DV TRẺ EM VIỆT',
  title: 'Hành Trình Kết Nối – Cùng Nhau Vươn Tầm',
  subtitle: 'TEAM BUILDING & NGHỈ DƯỠNG HỒ TRÀM 2027',
  resortName: 'Le Palmier Hồ Tràm Resort',
  dateDisplay: '16/01 – 17/01/2027',
  durationDisplay: '2 Ngày 1 Đêm',
  departureISO: '2027-01-16T05:00:00+07:00',
  googleDriveUrl:
    'https://drive.google.com/file/d/1OgbRzZmZgKNfVCEnwSgkCm_i3ZXXE8ul/view?usp=sharing',
  localPdfUrl: 'chuong-trinh-team-building-tre-em-viet.pdf',
  organizerPartner: 'Đất Việt Tour',
  transportVehicle: 'Xe du lịch 45 chỗ đời mới',
};

export interface HighlightCardItem {
  id: string;
  badge: string;
  emoji: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  secondaryImages: string[];
  spanClass: string;
  highlights: string[];
}

export const HIGHLIGHTS: HighlightCardItem[] = [
  {
    id: 'le-palmier',
    badge: 'LƯU TRÚ 4★ SÁT BIỂN',
    emoji: '🏖️',
    title: 'Nghỉ dưỡng sang - xịn - mịn tại Le Palmier Hồ Tràm',
    subtitle: 'Ốc đảo nhiệt đới xanh mát bên bờ cát trắng riêng tư',
    description:
      'Tận hưởng trọn vẹn vẻ đẹp của biển xanh, cát trắng mịn và không gian nghỉ dưỡng đẳng cấp tại Le Palmier Hồ Tràm Resort với hồ bơi tràn bờ rợp bóng dừa, khu Villa sân vườn và Le Soleil Beach Club sát biển.',
    image: 'images/resort-facade.webp',
    secondaryImages: [
      'images/hotram-aerial-banner.webp',
      'images/resort-villa-pool.webp',
      'images/resort-room-deluxe.webp',
    ],
    spanClass: 'md:col-span-7 md:row-span-2',
    highlights: [
      'Bãi biển riêng tư yên bình & hồ bơi trung tâm cabanas sang trọng',
      'Phòng nghỉ hướng biển/vườn tiện nghi chuẩn 4 sao quốc tế',
      'Buffet điểm tâm sáng & bữa trưa hải sản ấm cúng tại nhà hàng Resort',
    ],
  },
  {
    id: 'sun-world',
    badge: 'TRỌN GÓI VÉ & BUFFET',
    emoji: '🎢',
    title: 'Phá đảo Sun World Vũng Tàu',
    subtitle: '"Xả nhiệt" hết cỡ tại thiên đường công viên nước hiện đại',
    description:
      'Thử thách bản thân với hàng loạt đường trượt nước cảm giác mạnh kỷ lục, thả mình giữa vịnh sóng nhân tạo khổng lồ, thư giãn trên dòng sông lười và thưởng thức đại tiệc Buffet trưa ngay trong khuôn viên Sun World.',
    image: 'images/sunworld-vungtau-1.jpg',
    secondaryImages: ['images/sunworld-vungtau-2.jpg'],
    spanClass: 'md:col-span-5',
    highlights: [
      'Trọn gói vé vào cổng & toàn bộ trò chơi nước theo chương trình',
      'Đại tiệc Buffet trưa đa dạng nạp đầy năng lượng cho cả đoàn',
    ],
  },
  {
    id: 'team-building',
    badge: 'VỮNG TÂM VƯƠN TẦM',
    emoji: '💪',
    title: 'Team Building Bãi Biển Bùng Nổ',
    subtitle: 'Gắn Kết • Bản Lĩnh • Bứt Phá • Vươn Tầm',
    description:
      'Nơi các phòng ban đại gia đình Trẻ Em Việt phô diễn sức mạnh đồng đội trên bãi biển riêng của resort, vượt qua chuỗi thử thách liên hoàn sôi động và rinh về những phần quà cực kỳ hấp dẫn.',
    image: 'images/teambuilding-hotram.jpg',
    secondaryImages: ['images/beach-activities.webp'],
    spanClass: 'md:col-span-5',
    highlights: [
      'Kịch bản thiết kế riêng xoay quanh 4 giá trị cốt lõi Trẻ Em Việt',
      'Thử thách bãi biển đồng đội đầy tiếng cười & năng lượng',
    ],
  },
  {
    id: 'gala-dinner',
    badge: 'TOGETHER WE SHINE',
    emoji: '🎆',
    title: 'Gala Dinner & Pháo Hoa Rực Rỡ',
    subtitle: 'Đêm tiệc ngoài trời thăng hoa cảm xúc bên bờ đại dương',
    description:
      'Cháy hết mình trong đêm tiệc Gala Dinner "Together We Shine — Cùng kết nối, cùng nhau tỏa sáng!", thưởng thức hải sản tươi ngon, âm nhạc sôi động và chiêm ngưỡng màn bắn pháo hoa mãn nhãn trên bầu trời Hồ Tràm.',
    image: 'images/fireworks-night.jpg',
    secondaryImages: ['images/gala-outdoor.webp', 'images/beach-bar-dusk.webp'],
    spanClass: 'md:col-span-6',
    highlights: [
      'Không gian tiệc biển lung linh ánh đèn & sân khấu âm thanh sống động',
      'Màn trình diễn pháo hoa rực rỡ bên bờ biển Hồ Tràm',
    ],
  },
  {
    id: 'hamptons-pier',
    badge: 'BIỂU TƯỢNG ĐÔNG NAM Á',
    emoji: '📸',
    title: 'Check-in Cầu Ngắm Biển Hamptons Pier',
    subtitle: 'Cây cầu đi bộ vươn ra đại dương dài bậc nhất Đông Nam Á',
    description:
      'Thả dáng cực chất giữa đại dương bao la trên cây cầu ngắm biển dài 270m vươn thẳng ra biển xanh ngọc bích — tọa độ săn ảnh bình minh và gió biển đẹp mê hoặc tại Hồ Tràm.',
    image: 'images/hamptons-pier-1.jpg',
    secondaryImages: ['images/seafood-hotram.jpg'],
    spanClass: 'md:col-span-6',
    highlights: [
      'Tùy chọn linh hoạt sáng Ngày 2: Đi check-in cầu hoặc nghỉ dưỡng tại Resort',
      'Góc chụp panorama 360° giữa biển trời mênh mông cực ăn ảnh',
    ],
  },
  {
    id: 'internal-bonding',
    badge: 'KHOẢNH KHẮC TRẺ EM VIỆT',
    emoji: '🥂',
    title: 'Các Hoạt Động Giao Lưu & Gắn Kết Nội Bộ',
    subtitle: 'Ăn uống sum vầy • Du lịch khám phá • Đồng đội sẻ chia',
    description:
      'Hơn cả một chuyến nghỉ dưỡng, hành trình là dịp để toàn thể anh/chị/em Trẻ Em Việt cùng nâng ly bên bàn tiệc ấm cúng, đồng hành trên mọi cung đường du lịch, trò chuyện thâu đêm và lưu giữ những bức ảnh tập thể rực rỡ thanh xuân.',
    image: 'images/team/team-dining-1.webp',
    secondaryImages: [
      'images/team/team-dining-2.webp',
      'images/team/team-jeep-sea.webp',
      'images/team/team-company-banner.webp',
    ],
    spanClass: 'md:col-span-12',
    highlights: [
      'Những bữa tiệc liên hoan hải sản & nâng ly sum vầy giữa các phòng ban',
      'Hành trình du lịch tập thể gắn kết trên từng cung đường biển',
      'Lưu giữ trọn vẹn tinh thần “We’re Young & We Shine” của đại gia đình Trẻ Em Việt',
    ],
  },
];

export interface BondingPhotoItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: 'dining' | 'travel' | 'bonding';
  categoryLabel: string;
}

export const INTERNAL_BONDING_PHOTOS: BondingPhotoItem[] = [
  {
    id: 'dining-1',
    src: 'images/team/team-dining-1.webp',
    title: 'Nâng Ly Khai Tiệc & Gắn Kết Bàn Tròn',
    caption:
      'Cả bàn cùng chạm tay, nâng ly chúc mừng thành công và sẻ chia những câu chuyện vui sau giờ làm việc.',
    category: 'dining',
    categoryLabel: 'Ẩm thực & Giao lưu',
  },
  {
    id: 'dining-2',
    src: 'images/team/team-dining-2.webp',
    title: 'Đại Tiệc Sum Vầy Đại Gia Đình Trẻ Em Việt',
    caption:
      'Không khí rộn ràng tiếng cười bên mâm tiệc ấm cúng giữa các bộ phận công ty.',
    category: 'dining',
    categoryLabel: 'Ẩm thực & Giao lưu',
  },
  {
    id: 'jeep-sea',
    src: 'images/team/team-jeep-sea.webp',
    title: 'Hội Bạn Đồng Nghiệp Check-in Cung Đường Biển',
    caption:
      'Khoảnh khắc cực chất cùng xe Jeep hồng bên bờ biển xanh đầy nắng gió trong hành trình du lịch công ty.',
    category: 'travel',
    categoryLabel: 'Du lịch & Khám phá',
  },
  {
    id: 'company-banner',
    src: 'images/team/team-company-banner.webp',
    title: 'Đại Gia Đình Công Ty Trẻ Em Việt Rạng Rỡ Bên Nhau',
    caption:
      'Tập thể anh/chị/em cùng gia đình hội tụ đầy đủ trước thềm hành trình gắn kết và bứt phá.',
    category: 'bonding',
    categoryLabel: 'Gắn kết tập thể',
  },
  {
    id: 'dining-3',
    src: 'images/team/team-dining-3.webp',
    title: 'Đêm Giao Lưu Ẩm Thực & Âm Nhạc Sôi Động',
    caption:
      'Thưởng thức đặc sản địa phương trong không gian tiệc tối thoáng đãng cùng sân khấu âm nhạc nội bộ.',
    category: 'dining',
    categoryLabel: 'Ẩm thực & Giao lưu',
  },
  {
    id: 'gala-stage',
    src: 'images/team/team-gala-stage.webp',
    title: 'Sân Khấu Giao Lưu Văn Nghệ & Mini Game Nội Bộ',
    caption:
      'Những tràng pháo tay và phần thi giao lưu hài hước giúp các thành viên xích lại gần nhau hơn.',
    category: 'bonding',
    categoryLabel: 'Gắn kết tập thể',
  },
  {
    id: 'travel-town',
    src: 'images/team/team-travel-town.webp',
    title: 'Dạo Phố Check-in Cùng Team Đồng Nghiệp',
    caption:
      'Cùng nhau khám phá điểm đến mới, lưu lại những khung hình kỷ niệm tươi trẻ và tràn đầy năng lượng.',
    category: 'travel',
    categoryLabel: 'Du lịch & Khám phá',
  },
  {
    id: 'cafe-chill',
    src: 'images/team/team-cafe-chill.webp',
    title: 'Giờ Thư Giãn & Thả Tim Cùng Hội Chị Em',
    caption:
      'Góc chill rực rỡ sắc màu nơi mọi người cùng cà phê, trò chuyện và nạp lại năng lượng tích cực.',
    category: 'travel',
    categoryLabel: 'Du lịch & Khám phá',
  },
  {
    id: 'beach-group',
    src: 'images/team/team-beach-group.webp',
    title: 'Team Building Bãi Biển – Tinh Thần Đồng Đội Tỏa Sáng',
    caption:
      'Tập thể Trẻ Em Việt đoàn kết trên bãi cát trắng, sẵn sàng chinh phục mọi thử thách phía trước.',
    category: 'bonding',
    categoryLabel: 'Gắn kết tập thể',
  },
  {
    id: 'bus-trip',
    src: 'images/team/team-bus-trip.webp',
    title: 'Chuyến Xe Hào Hứng Khởi Hành Từ Sáng Sớm',
    caption:
      'Nụ cười rạng rỡ ngay từ phút tập trung lên xe du lịch, mở đầu một kỳ nghỉ trọn vẹn niềm vui.',
    category: 'travel',
    categoryLabel: 'Du lịch & Khám phá',
  },
];

export interface TimelineSlot {
  time: string;
  title: string;
  tag: string;
  description: string;
}

export const ITINERARY_DAYS: Array<{
  dayKey: 'day1' | 'day2';
  dayNumber: string;
  dateLabel: string;
  routeTitle: string;
  coverImage: string;
  slots: TimelineSlot[];
}> = [
  {
    dayKey: 'day1',
    dayNumber: 'NGÀY 01',
    dateLabel: 'Thứ Bảy • 16/01/2027',
    routeTitle: 'TP.HCM – SUN WORLD VŨNG TÀU – LE PALMIER HỒ TRÀM',
    coverImage: 'images/sunworld-vungtau-2.jpg',
    slots: [
      {
        time: '05h00',
        title: 'Khởi hành – Sẵn sàng bứt phá',
        tag: 'Xuất phát',
        description:
          'Đại gia đình Trẻ Em Việt tập trung tại điểm hẹn. Xe du lịch 45 chỗ đời mới và HDV Đất Việt Tour đón đoàn khởi hành đi Vũng Tàu – Hồ Tràm.',
      },
      {
        time: '06h30',
        title: 'Nạp năng lượng tại Mekong Restop Long Thành',
        tag: 'Điểm tâm sáng',
        description:
          'Đoàn dùng điểm tâm sáng tại nhà hàng Mekong Restop Long Thành. Tiếp tục hành trình, HDV tổ chức trò chơi hoạt náo, giao lưu đố vui có thưởng đầy ắp tiếng cười trên xe.',
      },
      {
        time: '09h00',
        title: 'Bùng nổ năng lượng – Chinh phục Sun World Vũng Tàu',
        tag: 'Công viên nước',
        description:
          'Tự do khám phá thiên đường công viên nước hiện đại: chinh phục đường trượt nước tốc độ cao, hòa mình vào hồ tạo sóng khổng lồ và thư giãn trên dòng sông lười.',
      },
      {
        time: '11h30',
        title: 'Thưởng thức Đại tiệc Buffet Trưa tại Sun World',
        tag: 'Ẩm thực Buffet',
        description:
          'Đoàn dùng Buffet cơm trưa thịnh soạn tại nhà hàng ngay trong khuôn viên Sun World Vũng Tàu, nạp lại năng lượng cho hành trình buổi chiều.',
      },
      {
        time: '13h00',
        title: 'Check-in Le Palmier Hồ Tràm Resort',
        tag: 'Nghỉ dưỡng 4★',
        description:
          'Di chuyển về Le Palmier Hồ Tràm Resort, làm thủ tục nhận phòng, nghỉ ngơi thư giãn giữa không gian ốc đảo nhiệt đới xanh mát sát biển.',
      },
      {
        time: '15h30',
        title: 'Team Building Bãi Biển: "TRẺ EM VIỆT – VỮNG TÂM VƯƠN TẦM"',
        tag: 'Tâm điểm gắn kết',
        description:
          'Tập trung tại bãi biển riêng của resort, cháy hết mình với chuỗi thử thách đồng đội sôi động xoay quanh 4 giá trị cốt lõi: Gắn Kết – Bản Lĩnh – Bứt Phá – Vươn Tầm.',
      },
      {
        time: '17h00',
        title: 'Tự do tắm biển & Ngắm hoàng hôn tại Resort',
        tag: 'Thư giãn',
        description:
          'Tự do đắm mình trong làn nước biển Hồ Tràm trong xanh, thư giãn tại hồ bơi cabanas và chuẩn bị trang phục lộng lẫy cho đêm tiệc tối.',
      },
      {
        time: '18h30',
        title: 'Gala Dinner & Pháo Hoa: "TOGETHER WE SHINE"',
        tag: 'Đêm tiệc & Pháo hoa',
        description:
          'Đêm tiệc ngoài trời rực rỡ với chủ đề "Cùng kết nối, cùng nhau tỏa sáng!", thưởng thức hải sản tươi ngon, bùng nổ âm nhạc, giao lưu nội bộ và chiêm ngưỡng màn bắn pháo hoa mãn nhãn.',
      },
      {
        time: '21h30',
        title: 'Kết thúc Gala – Tự do dạo biển đêm',
        tag: 'Nghỉ đêm Resort',
        description:
          'Khép lại chương trình Gala Dinner ấm áp, các thành viên tự do giao lưu bên bờ biển hoặc trở về phòng Le Palmier Resort nghỉ ngơi.',
      },
    ],
  },
  {
    dayKey: 'day2',
    dayNumber: 'NGÀY 02',
    dateLabel: 'Chủ Nhật • 17/01/2027',
    routeTitle: 'BÌNH MINH HỒ TRÀM – CẦU HAMPTONS PIER – TP.HCM',
    coverImage: 'images/hamptons-pier-1.jpg',
    slots: [
      {
        time: '07h00',
        title: 'Buffet sáng tại Resort & Tùy chọn Check-in Cầu Hamptons Pier',
        tag: '2 Trải nghiệm linh hoạt',
        description:
          'Thưởng thức điểm tâm sáng tại Le Palmier Resort và tắm biển sớm. Sau bữa sáng, thành viên có thể chọn đi check-in Cầu ngắm biển Hamptons Pier dài 270m vươn ra đại dương hoặc tự do nghỉ dưỡng, tận hưởng tiện ích tại Resort.',
      },
      {
        time: '11h00',
        title: 'Làm thủ tục trả phòng (Check-out)',
        tag: 'Thu xếp hành lý',
        description:
          'Quý thành viên kiểm tra tư trang hành lý và làm thủ tục check-out tại sảnh Le Palmier Hồ Tràm Resort.',
      },
      {
        time: '12h00',
        title: 'Dùng bữa trưa tại Nhà hàng Resort',
        tag: 'Ẩm thực trưa',
        description:
          'Đoàn dùng bữa trưa ấm cúng với thực đơn đặc sản địa phương tại nhà hàng của Le Palmier Resort trước khi lên xe khởi hành về lại TP.HCM.',
      },
      {
        time: '15h00',
        title: 'Dừng chân tại Trạm Bò Sữa Long Thành',
        tag: 'Mua sắm đặc sản',
        description:
          'Đoàn dừng chân nghỉ ngơi, thư giãn và tự do mua sắm sữa tươi, bánh sữa, đặc sản làm quà cho gia đình và người thân.',
      },
      {
        time: '17h00',
        title: 'Về tới điểm hẹn ban đầu tại TP.HCM',
        tag: 'Khép lại hành trình',
        description:
          'Đoàn về tới điểm đón ban đầu an toàn. Kết thúc chuyến du lịch Team Building Hồ Tràm 2027 tràn đầy năng lượng và kỷ niệm tuyệt đẹp!',
      },
    ],
  },
];

export const BROCHURE_PAGES = [
  {
    page: 1,
    title: 'Trang bìa: Hồ Tràm 2N1D – Kết Nối • Bứt Phá • Thành Công',
    src: 'brochure/page-1.jpg',
  },
  {
    page: 2,
    title: 'Điểm nhấn hành trình & Phương tiện xe 45 chỗ',
    src: 'brochure/page-2.jpg',
  },
  {
    page: 3,
    title: 'Lịch trình Ngày 01 (Sáng): Khởi hành & Sun World Vũng Tàu',
    src: 'brochure/page-3.jpg',
  },
  {
    page: 4,
    title: 'Lịch trình Ngày 01 (Chiều): Buffet, Resort & Team Building',
    src: 'brochure/page-4.jpg',
  },
  {
    page: 5,
    title: 'Đêm Gala Dinner "Together We Shine" & Quà tặng Đất Việt Tour',
    src: 'brochure/page-5.jpg',
  },
  {
    page: 6,
    title: 'Lịch trình Ngày 02: Cầu Hamptons Pier & Chia tay Hồ Tràm',
    src: 'brochure/page-6.jpg',
  },
];
