import React from 'react';
import { BookOpen, CalendarDays, ExternalLink, MapPin } from 'lucide-react';
import { EVENT_INFO } from '../data/eventData';

interface FooterProps {
  onOpenBrochure: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBrochure }) => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#020A12] border-t border-white/10 py-14 text-slate-400 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/95 p-1 flex items-center justify-center">
              <img
                src="images/logo-tre-em-viet-icon.png"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    'images/logo-tre-em-viet-clean.png';
                }}
                alt="Trẻ Em Việt"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#E8C967]">
                {EVENT_INFO.companyFull}
              </p>
              <p className="font-serif-editorial text-lg font-bold text-white">
                Team Building Hồ Tràm • 16–17/01/2027
              </p>
            </div>
          </div>
          <p className="text-slate-400 leading-relaxed max-w-lg">
            Chuyến du lịch nghỉ dưỡng kết hợp Team Building tri ân toàn thể anh/chị/em đại
            gia đình Trẻ Em Việt. Cùng nhau nạp đầy năng lượng và hướng tới một năm 2027
            bứt phá rực rỡ!
          </p>
          <p className="inline-flex items-center gap-1.5 text-slate-300">
            <MapPin className="w-4 h-4 text-[#E8C967]" />
            Lưu trú: <strong>Le Palmier Hồ Tràm Resort</strong> • Đơn vị đồng hành:{' '}
            <strong>Đất Việt Tour</strong>
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">
            Nội dung chương trình
          </h4>
          <ul className="space-y-2">
            <li>
              <button
                onClick={() => scrollTo('highlights')}
                className="hover:text-[#F5DC8B] cursor-pointer"
              >
                ✨ 6 Điểm nhấn hành trình
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollTo('resort-gallery')}
                className="hover:text-[#F5DC8B] cursor-pointer"
              >
                🏖️ Không gian Le Palmier 4★
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollTo('internal-bonding')}
                className="hover:text-[#F5DC8B] cursor-pointer"
              >
                🥂 Giao lưu & gắn kết nội bộ
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollTo('itinerary')}
                className="hover:text-[#F5DC8B] cursor-pointer"
              >
                📆 Lịch trình chi tiết 2N1D
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">
            Tài liệu chính thức
          </h4>
          <div className="space-y-2">
            <button
              onClick={onOpenBrochure}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/8 hover:bg-white/14 border border-white/15 text-xs font-bold text-[#F5DC8B] cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              Xem Brochure Gốc (6 Trang)
            </button>
            <a
              href={EVENT_INFO.googleDriveUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-teal-300"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Mở Google Drive Gốc
            </a>
          </div>
          <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <CalendarDays className="w-3.5 h-3.5 text-teal-300" />
            Khởi hành: 05h00, ngày 16/01/2027
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/8 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>© 2026–2027 Công ty TNHH SXTM DV Trẻ Em Việt. All rights reserved.</span>
        <span>Hành Trình Kết Nối – Cùng Nhau Vươn Tầm • Hồ Tràm 2027</span>
      </div>
    </footer>
  );
};
