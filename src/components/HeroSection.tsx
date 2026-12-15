import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  BookOpen,
  Bus,
  CalendarDays,
  Clock,
  Gift,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { EVENT_INFO } from '../data/eventData';

interface HeroSectionProps {
  onOpenBrochure: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(iso: string): TimeLeft {
  const diff = Math.max(0, new Date(iso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBrochure }) => {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 180]);
  const contentOpacity = useTransform(scrollY, [0, 520], [1, 0.2]);

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calcTimeLeft(EVENT_INFO.departureISO)
  );
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calcTimeLeft(EVENT_INFO.departureISO));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToItinerary = () => {
    document.getElementById('itinerary')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative isolate min-h-[100svh] flex items-center justify-center overflow-hidden pt-28 pb-16">
      {/* Parallax Cinematic Video / Aerial Resort Backdrop */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        <img
          src="images/resort-facade.webp"
          alt="Le Palmier Hồ Tràm Resort"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="images/resort-facade.webp"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover scale-105 transition-opacity duration-1000 ${
            videoReady ? 'opacity-90' : 'opacity-0'
          }`}
        >
          <source src="images/hero-loop.mp4" type="video/mp4" />
        </video>

        {/* Multi-layered luxury ocean vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#04121F]/70 via-[#04121F]/35 to-[#04121F]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(4,18,31,0.18)_0%,rgba(4,18,31,0.72)_100%)]" />
      </motion.div>

      {/* Main Editorial Hero Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10"
      >
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left 7 columns: Story & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#D4AF37]/40 text-xs font-semibold tracking-[0.16em] uppercase text-[#F6DF93]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E8C967]" />
              <span>ĐẠI GIA ĐÌNH CÔNG TY TRẺ EM VIỆT</span>
              <span className="text-white/30">•</span>
              <span className="text-teal-300">TÀI TRỢ 100%</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="space-y-3"
            >
              <p className="text-sm sm:text-base uppercase tracking-[0.28em] text-teal-300/95 font-semibold">
                Team Building & Nghỉ Dưỡng Hồ Tràm
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.12] tracking-tight text-white">
                Tạm Gác Deadline,{' '}
                <span className="italic text-gold-shimmer block sm:inline">
                  Cùng Nhau Tỏa Sáng
                </span>{' '}
                Giữa Biển Trời Hồ Tràm
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              Thân gửi đại gia đình <strong className="text-white">Trẻ Em Việt</strong>! Sau
              những ngày tháng cùng nhau "cày" deadline hết công suất, đã đến lúc xách vali
              về ốc đảo nhiệt đới{' '}
              <strong className="text-[#F5DC8B]">Le Palmier Hồ Tràm Resort</strong>, phá đảo{' '}
              <strong className="text-teal-300">Sun World Vũng Tàu</strong> và cháy hết mình
              trong đêm Gala Dinner & Pháo hoa rực rỡ.
            </motion.p>

            {/* Key Pill Facts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-ocean text-xs sm:text-sm text-slate-100">
                <MapPin className="w-4 h-4 text-[#E8C967] shrink-0" />
                <span>
                  Lưu trú: <strong>Le Palmier Hồ Tràm Resort</strong>
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-ocean text-xs sm:text-sm text-slate-100">
                <CalendarDays className="w-4 h-4 text-teal-300 shrink-0" />
                <span>
                  <strong>16/01 – 17/01/2027</strong> (2 Ngày 1 Đêm)
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-ocean text-xs sm:text-sm text-slate-100">
                <Gift className="w-4 h-4 text-amber-300 shrink-0" />
                <span>
                  Đài thọ <strong>100% chi phí</strong> chương trình
                </span>
              </div>
            </motion.div>

            {/* Informational CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2"
            >
              <button
                onClick={scrollToItinerary}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm sm:text-base font-bold text-[#04121F] bg-gradient-to-r from-[#F8E296] via-[#D4AF37] to-[#E6BE4A] hover:brightness-110 shadow-[0_12px_38px_rgba(212,175,55,0.42)] transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>Khám Phá Lịch Trình 2N1D</span>
                <ArrowDownRight className="w-5 h-5" />
              </button>

              <button
                onClick={onOpenBrochure}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/16 backdrop-blur-md border border-white/20 transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#E8C967]" />
                <span>Xem Brochure Gốc (6 Trang)</span>
              </button>
            </motion.div>
          </div>

          {/* Right 5 columns: Luxury Departure Countdown & Quick Summary Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl glass-gold p-6 sm:p-7 shadow-[0_25px_70px_rgba(0,0,0,0.55)] relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-[#D4AF37]/20 blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F6DF93]">
                  <Clock className="w-4 h-4 animate-pulse text-amber-300" />
                  Đếm ngược giờ khởi hành
                </div>
                <span className="px-3 py-1 rounded-full bg-teal-400/20 border border-teal-300/35 text-[11px] font-bold text-teal-200">
                  05h00 • 16/01/2027
                </span>
              </div>

              {/* 4 Countdown Boxes */}
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3 mb-5">
                {[
                  { label: 'Ngày', value: timeLeft.days },
                  { label: 'Giờ', value: timeLeft.hours },
                  { label: 'Phút', value: timeLeft.minutes },
                  { label: 'Giây', value: timeLeft.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-2xl bg-[#04121F]/75 border border-white/12 py-3.5 px-2 text-center shadow-inner"
                  >
                    <div className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {String(unit.value).padStart(2, '0')}
                    </div>
                    <div className="text-[11px] uppercase tracking-widest text-slate-400 mt-1">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-white/6 border border-white/12 p-3.5 mb-5">
                <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                  🌴 <strong>Thông tin chuyến đi:</strong> Chương trình nghỉ dưỡng 2 ngày
                  1 đêm tại <strong className="text-[#FFE48F]">Le Palmier Hồ Tràm</strong>{' '}
                  do Công ty tài trợ 100% chi phí theo lịch trình (không bao gồm chi tiêu
                  cá nhân phát sinh).
                </p>
              </div>

              {/* Mini Resort Preview Strip */}
              <div className="grid grid-cols-3 gap-2.5 mb-5">
                {[
                  { src: 'images/resort-pool-wide.webp', cap: 'Le Palmier 4★' },
                  { src: 'images/sunworld-vungtau-1.jpg', cap: 'Sun World VT' },
                  { src: 'images/team/team-dining-1.webp', cap: 'Giao lưu nội bộ' },
                ].map((thumb) => (
                  <div
                    key={thumb.cap}
                    className="group relative h-20 rounded-xl overflow-hidden border border-white/15"
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.cap}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent flex items-end p-1.5">
                      <span className="text-[10px] font-semibold text-white">
                        {thumb.cap}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trip Summary Footer */}
              <div className="flex items-center justify-between text-xs text-slate-300 pt-2 border-t border-white/10">
                <span className="inline-flex items-center gap-1.5">
                  <Bus className="w-3.5 h-3.5 text-[#E8C967]" />
                  Xe du lịch 45 chỗ đời mới
                </span>
                <span className="font-semibold text-teal-300">
                  Đồng hành: Đất Việt Tour
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
