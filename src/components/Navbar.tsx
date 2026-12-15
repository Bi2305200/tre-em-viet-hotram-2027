import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Compass, Menu, Sparkles, X } from 'lucide-react';

interface NavbarProps {
  onOpenBrochure: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBrochure }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-2.5 bg-[#04121F]/88 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
          : 'py-4 bg-gradient-to-b from-[#04121F]/85 via-[#04121F]/40 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Co-branded Identity */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="relative h-11 w-11 rounded-2xl bg-white/95 p-1 shadow-[0_0_25px_rgba(212,175,55,0.3)] ring-1 ring-[#D4AF37]/50 overflow-hidden flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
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
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#E8C967]">
                TRẺ EM VIỆT
              </span>
              <span className="text-white/30">×</span>
              <span className="text-[11px] font-medium tracking-wider uppercase text-teal-300/90 hidden sm:inline">
                LE PALMIER HỒ TRÀM
              </span>
            </div>
            <p className="font-serif-editorial text-sm sm:text-base font-semibold text-white tracking-wide">
              Company Trip 2027
            </p>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-200/90">
          <button
            onClick={() => scrollTo('highlights')}
            className="hover:text-[#E8C967] transition-colors cursor-pointer"
          >
            Điểm nhấn
          </button>
          <button
            onClick={() => scrollTo('resort-gallery')}
            className="hover:text-[#E8C967] transition-colors cursor-pointer"
          >
            Le Palmier 4★
          </button>
          <button
            onClick={() => scrollTo('internal-bonding')}
            className="hover:text-[#E8C967] transition-colors cursor-pointer"
          >
            Giao lưu nội bộ
          </button>
          <button
            onClick={() => scrollTo('itinerary')}
            className="hover:text-[#E8C967] transition-colors cursor-pointer"
          >
            Lịch trình 2N1D
          </button>
        </nav>

        {/* Right Informational Action */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={() => scrollTo('itinerary')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-200 bg-white/6 hover:bg-white/12 border border-white/15 transition-all cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-teal-300" />
            Xem Lịch Trình
          </button>

          <button
            onClick={onOpenBrochure}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#04121F] bg-gradient-to-r from-[#F3D77D] via-[#D4AF37] to-[#E9C45A] hover:brightness-110 shadow-[0_0_28px_rgba(212,175,55,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            Brochure Gốc (6 Trang)
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2.5 rounded-xl bg-white/8 border border-white/15 text-white cursor-pointer"
          aria-label="Mở menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden mt-2 mx-4 rounded-2xl glass-ocean p-4 space-y-2 shadow-2xl"
        >
          <button
            onClick={() => scrollTo('highlights')}
            className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/8 text-sm font-medium flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#E8C967]" /> Điểm nhấn chuyến đi
          </button>
          <button
            onClick={() => scrollTo('resort-gallery')}
            className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/8 text-sm font-medium"
          >
            🏖️ Không gian Le Palmier 4★
          </button>
          <button
            onClick={() => scrollTo('internal-bonding')}
            className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/8 text-sm font-medium"
          >
            🥂 Hoạt động giao lưu & gắn kết nội bộ
          </button>
          <button
            onClick={() => scrollTo('itinerary')}
            className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/8 text-sm font-medium"
          >
            📆 Lịch trình chi tiết 2N1D
          </button>
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenBrochure();
            }}
            className="w-full py-3 rounded-xl font-bold text-sm text-[#04121F] bg-gradient-to-r from-[#F3D77D] to-[#D4AF37]"
          >
            📖 Xem Brochure Lịch Trình (6 Trang)
          </button>
        </motion.div>
      )}
    </motion.header>
  );
};
