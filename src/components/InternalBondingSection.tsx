import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  HeartHandshake,
  UtensilsCrossed,
  Users,
  X,
} from 'lucide-react';
import { BondingPhotoItem, INTERNAL_BONDING_PHOTOS } from '../data/eventData';

type FilterType = 'all' | 'dining' | 'travel' | 'bonding';

export const InternalBondingSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const visiblePhotos =
    filter === 'all'
      ? INTERNAL_BONDING_PHOTOS
      : INTERNAL_BONDING_PHOTOS.filter((p) => p.category === filter);

  const activePhoto: BondingPhotoItem | null =
    activeIdx !== null ? visiblePhotos[activeIdx] || null : null;

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight')
        setActiveIdx((i) => (i === null ? null : (i + 1) % visiblePhotos.length));
      if (e.key === 'ArrowLeft')
        setActiveIdx((i) =>
          i === null ? null : (i - 1 + visiblePhotos.length) % visiblePhotos.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, visiblePhotos.length]);

  const tabs: Array<{ id: FilterType; label: string; icon: React.ReactNode }> = [
    {
      id: 'all',
      label: `Tất cả (${INTERNAL_BONDING_PHOTOS.length})`,
      icon: <Users className="w-3.5 h-3.5" />,
    },
    {
      id: 'dining',
      label: 'Ăn uống & Giao lưu',
      icon: <UtensilsCrossed className="w-3.5 h-3.5" />,
    },
    {
      id: 'travel',
      label: 'Du lịch & Check-in',
      icon: <Camera className="w-3.5 h-3.5" />,
    },
    {
      id: 'bonding',
      label: 'Tập thể gắn kết',
      icon: <HeartHandshake className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <section
      id="internal-bonding"
      className="py-24 relative bg-gradient-to-b from-[#04121F] via-[#061A2C] to-[#04121F]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading + Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-3 max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-xs font-bold uppercase tracking-[0.2em] text-[#F5DC8B]">
              🥂 KHOẢNH KHẮC ĐẠI GIA ĐÌNH TRẺ EM VIỆT
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-white leading-tight">
              Các Hoạt Động{' '}
              <span className="italic text-gold-shimmer">
                Giao Lưu & Gắn Kết Nội Bộ
              </span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Những khung hình thực tế đậm chất đồng đội của anh/chị/em Trẻ Em Việt — cùng
              nhau ăn uống sum vầy, rong ruổi trên những chuyến xe du lịch và thắt chặt
              tình thân giữa các phòng ban.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setFilter(tab.id);
                    setActiveIdx(null);
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#F5DC8B] to-[#D4AF37] text-[#04121F] shadow-lg'
                      : 'bg-white/6 hover:bg-white/12 text-slate-200 border border-white/12'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Curated Photo Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <AnimatePresence mode="popLayout">
            {visiblePhotos.map((photo, idx) => {
              // Featured large tiles for first two items in 'all' view
              const spanClass =
                filter === 'all' && idx < 2
                  ? 'md:col-span-6 h-80 sm:h-96'
                  : 'md:col-span-4 h-72';

              return (
                <motion.figure
                  layout
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setActiveIdx(idx)}
                  className={`${spanClass} group relative rounded-3xl overflow-hidden border border-white/12 bg-[#071C2E] shadow-xl cursor-pointer`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030D17] via-[#04121F]/35 to-black/10 opacity-90 group-hover:opacity-100 transition-opacity" />

                  <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#04121F]/75 backdrop-blur-md text-[#F5DC8B] border border-[#D4AF37]/35">
                      {photo.categoryLabel}
                    </span>
                    <span className="h-8 w-8 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/80 group-hover:text-[#FFE48F] group-hover:scale-110 transition-all">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <figcaption className="absolute bottom-5 inset-x-5 space-y-1">
                    <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-white group-hover:text-[#F8E296] transition-colors">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-slate-200/90 line-clamp-2">
                      {photo.caption}
                    </p>
                  </figcaption>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Carousel */}
      <AnimatePresence>
        {activePhoto && activeIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full space-y-4"
            >
              <div className="flex items-center justify-between gap-3 px-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#E8C967]">
                    {activePhoto.categoryLabel} • {activeIdx + 1}/{visiblePhotos.length}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {activePhoto.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveIdx(null)}
                  className="h-10 w-10 rounded-full bg-white/12 hover:bg-white/24 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative flex items-center justify-center">
                <button
                  onClick={() =>
                    setActiveIdx(
                      (activeIdx - 1 + visiblePhotos.length) % visiblePhotos.length
                    )
                  }
                  className="absolute left-2 z-10 h-11 w-11 rounded-full bg-black/65 hover:bg-[#D4AF37] text-white hover:text-[#04121F] border border-white/20 flex items-center justify-center cursor-pointer"
                  aria-label="Ảnh trước"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <motion.img
                  key={activePhoto.src}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="max-h-[72vh] w-auto max-w-full object-contain rounded-2xl border border-white/15 shadow-2xl"
                />

                <button
                  onClick={() =>
                    setActiveIdx((activeIdx + 1) % visiblePhotos.length)
                  }
                  className="absolute right-2 z-10 h-11 w-11 rounded-full bg-black/65 hover:bg-[#D4AF37] text-white hover:text-[#04121F] border border-white/20 flex items-center justify-center cursor-pointer"
                  aria-label="Ảnh sau"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <p className="text-center text-sm text-slate-300 max-w-2xl mx-auto">
                {activePhoto.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
