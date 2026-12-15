import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  BookOpen,
  Bus,
  Download,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { EVENT_INFO, ITINERARY_DAYS } from '../data/eventData';

interface ItineraryTimelineProps {
  onOpenBrochure: () => void;
}

export const ItineraryTimeline: React.FC<ItineraryTimelineProps> = ({
  onOpenBrochure,
}) => {
  const [activeDay, setActiveDay] = useState<'day1' | 'day2'>('day1');
  const currentDay =
    ITINERARY_DAYS.find((d) => d.dayKey === activeDay) || ITINERARY_DAYS[0];

  return (
    <section id="itinerary" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 space-y-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-xs font-bold uppercase tracking-[0.2em] text-[#F5DC8B]">
            📆 LỊCH TRÌNH DỰ KIẾN • 16/01 – 17/01/2027
          </span>
          <h2 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-white">
            Hành Trình <span className="italic text-gold-shimmer">2 Ngày 1 Đêm</span> Trọn
            Vẹn Cảm Xúc
          </h2>
          <p className="text-slate-300 text-base">
            Thiết kế tối ưu giữa vui chơi giải trí năng động, gắn kết đồng đội và nghỉ
            dưỡng thư thái bên bờ biển Hồ Tràm.
          </p>

          {/* Brochure Quick Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onOpenBrochure}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#04121F] bg-gradient-to-r from-[#F6DF93] to-[#D4AF37] hover:brightness-110 shadow-lg cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              Xem Brochure Gốc Đất Việt Tour (6 Trang)
            </button>
            <a
              href={EVENT_INFO.localPdfUrl}
              download="Chuong-Trinh-Team-Building-Tre-Em-Viet-Ho-Tram.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-100 bg-white/8 hover:bg-white/14 border border-white/15 transition-colors"
            >
              <Download className="w-4 h-4 text-teal-300" />
              Tải PDF
            </a>
            <a
              href={EVENT_INFO.googleDriveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-200 bg-white/5 hover:bg-white/12 border border-white/12 transition-colors"
            >
              <span>Google Drive</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#E8C967]" />
            </a>
          </div>
        </motion.div>

        {/* Day Switcher Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-grid grid-cols-2 gap-2 p-1.5 rounded-2xl glass-ocean border border-white/15 w-full max-w-xl">
            {ITINERARY_DAYS.map((day) => {
              const active = day.dayKey === activeDay;
              return (
                <button
                  key={day.dayKey}
                  onClick={() => setActiveDay(day.dayKey)}
                  className={`relative px-5 py-3.5 rounded-xl text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#E8C967] text-[#04121F] shadow-lg'
                      : 'bg-white/6 border border-white/12 text-white hover:bg-white/12'
                  }`}
                >
                  <div
                    className={`text-xs font-extrabold uppercase tracking-wider ${
                      active ? 'text-[#04121F]' : 'text-teal-300'
                    }`}
                  >
                    {day.dayNumber}
                  </div>
                  <div
                    className={`text-sm sm:text-base font-bold mt-0.5 ${
                      active ? 'text-[#04121F]' : 'text-white'
                    }`}
                  >
                    {day.dateLabel}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentDay.dayKey}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="grid lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Sticky Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <div className="rounded-3xl overflow-hidden glass-ocean border border-white/12 shadow-xl">
                <div className="relative h-52">
                  <img
                    src={currentDay.coverImage}
                    alt={currentDay.routeTitle}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061829] via-black/25 to-transparent" />
                  <div className="absolute bottom-4 inset-x-5">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#D4AF37] text-[#04121F]">
                      {currentDay.dayNumber} • {currentDay.dateLabel}
                    </span>
                    <h3 className="font-serif-editorial text-xl font-bold text-white mt-2">
                      {currentDay.routeTitle}
                    </h3>
                  </div>
                </div>

                <div className="p-5 space-y-3 text-xs sm:text-sm text-slate-200">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                    <span>
                      <strong>Tài trợ 100%</strong> chi phí theo chương trình (vé cổng, ăn
                      uống, lưu trú resort 4★, Gala Dinner).
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Bus className="w-4 h-4 text-[#E8C967] shrink-0 mt-0.5" />
                    <span>
                      Di chuyển bằng <strong>Xe du lịch 45 chỗ</strong> đời mới cùng đội
                      ngũ HDV Đất Việt Tour.
                    </span>
                  </div>
                </div>
              </div>

              {/* 4 Core Values Card */}
              <div className="rounded-3xl glass-gold p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F6DF93]">
                  <Award className="w-4 h-4" /> 4 Giá Trị Cốt Lõi Team Building
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {['🤝 GẮN KẾT', '🛡️ BẢN LĨNH', '🚀 BỨT PHÁ', '🏆 VƯƠN TẦM'].map(
                    (val) => (
                      <div
                        key={val}
                        className="px-3 py-2.5 rounded-xl bg-[#04121F]/70 border border-white/10 text-xs font-bold text-center text-white"
                      >
                        {val}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Right Vertical Timeline */}
            <div className="lg:col-span-8 relative pl-6 sm:pl-8 before:content-[''] before:absolute before:left-2.5 sm:before:left-3.5 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-[#D4AF37] before:via-teal-400/60 before:to-transparent space-y-5">
              {currentDay.slots.map((slot, index) => (
                <motion.div
                  key={slot.time + slot.title}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="relative rounded-2xl glass-ocean p-5 sm:p-6 border border-white/10 hover:border-[#D4AF37]/45 transition-colors"
                >
                  {/* Timeline Glowing Node */}
                  <span className="absolute -left-[25px] sm:-left-[29px] top-6 h-4 w-4 rounded-full bg-[#04121F] border-2 border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.8)]" />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-sm font-extrabold text-[#FFE48F] tabular-nums">
                      {slot.time}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-teal-500/15 text-teal-300 border border-teal-400/25">
                      {slot.tag}
                    </span>
                  </div>

                  <h4 className="text-lg sm:text-xl font-bold text-white mb-1.5">
                    {slot.title}
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {slot.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
