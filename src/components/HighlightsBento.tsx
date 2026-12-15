import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Expand, Sparkles, X } from 'lucide-react';
import { HIGHLIGHTS, HighlightCardItem } from '../data/eventData';

const RESORT_GALLERY = [
  {
    src: 'images/resort-facade.webp',
    title: 'Toàn cảnh Le Palmier Hồ Tràm Resort lúc hoàng hôn',
    tag: 'Kiến trúc nhiệt đới',
  },
  {
    src: 'images/hotram-aerial-banner.webp',
    title: 'Hồ bơi trung tâm Cabanas rợp bóng dừa xanh mát',
    tag: 'Hồ bơi tràn bờ',
  },
  {
    src: 'images/resort-villa-pool.webp',
    title: 'Khu biệt thự sân vườn & hồ bơi riêng tư sang trọng',
    tag: 'Private Villa Pool',
  },
  {
    src: 'images/resort-room-deluxe.webp',
    title: 'Không gian phòng nghỉ hiện đại, ấm cúng chuẩn 4 sao',
    tag: 'Phòng nghỉ tiện nghi',
  },
  {
    src: 'images/gala-outdoor.webp',
    title: 'Không gian tiệc tối ngoài trời sát bờ biển Hồ Tràm',
    tag: 'Bãi biển riêng tư',
  },
  {
    src: 'images/beach-bar-dusk.webp',
    title: 'Le Soleil Beach Club lung linh ánh đèn đón gió biển',
    tag: 'Beach Club & Chill',
  },
];

export const HighlightsBento: React.FC = () => {
  const [selectedCard, setSelectedCard] = useState<HighlightCardItem | null>(null);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(
    null
  );

  return (
    <>
      {/* Điểm Nhấn "Hot" Bento Grid */}
      <section id="highlights" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65 }}
            className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/30 text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
              <Sparkles className="w-3.5 h-3.5" /> Chuyến đi lần này có gì "HOT"?
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-white leading-tight">
              6 Trải Nghiệm{' '}
              <span className="italic text-gold-shimmer">Sang – Xịn – Mịn</span> Dành
              Riêng Cho Trẻ Em Việt
            </h2>
            <p className="text-slate-300/90 text-base sm:text-lg">
              Từ thiên đường giải trí nước Sun World Vũng Tàu, ốc đảo nghỉ dưỡng Le Palmier
              Hồ Tràm, cầu ngắm biển Hamptons Pier, đêm Gala pháo hoa đến những khoảnh khắc
              ăn uống, giao lưu gắn kết nội bộ đáng nhớ.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {HIGHLIGHTS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedCard(item)}
                className={`${item.spanClass} group relative rounded-3xl overflow-hidden border border-white/12 bg-[#071C2E] shadow-[0_20px_50px_rgba(0,0,0,0.4)] cursor-pointer min-h-[390px] sm:min-h-[420px] p-6 sm:p-8 flex flex-col justify-between gap-12`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030E18] via-[#04121F]/70 to-black/25 group-hover:via-[#04121F]/60 transition-colors duration-500" />

                {/* Top Badges in flow — zero overlap guaranteed */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#04121F]/80 backdrop-blur-md border border-[#D4AF37]/45 text-[11px] font-bold tracking-wider uppercase text-[#F5DC8B]">
                    <span>{item.emoji}</span>
                    <span>{item.badge}</span>
                  </span>
                  <span className="h-9 w-9 shrink-0 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/85 group-hover:text-[#F5DC8B] group-hover:scale-110 transition-all">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-teal-300">
                    {item.subtitle}
                  </p>
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white leading-snug group-hover:text-[#F8E296] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-200/90 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    {item.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="inline-flex items-center gap-1.5 text-xs text-emerald-200/95 bg-white/8 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                        <span>{hl}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Le Palmier Resort Visual Showcase */}
      <section id="resort-gallery" className="py-20 bg-[#030D17]/80 border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E8C967]">
                ĐỊA ĐIỂM LƯU TRÚ CHÍNH THỨC
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-white">
                Không Gian Nghỉ Dưỡng{' '}
                <span className="italic text-gold-shimmer">Le Palmier Hồ Tràm Resort</span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base">
                Ốc đảo xanh chuẩn 4 sao nằm ngay sát bờ biển Hồ Tràm thơ mộng với bãi tắm
                riêng yên tĩnh, hồ bơi trung tâm rợp bóng dừa, khu Villa hồ bơi riêng và
                ẩm thực biển tươi ngon.
              </p>
            </div>
            <a
              href="#internal-bonding"
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#04121F] bg-[#E8C967] hover:brightness-110 transition-all"
            >
              Xem ảnh giao lưu nội bộ →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RESORT_GALLERY.map((photo, idx) => (
              <motion.div
                key={photo.src}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                onClick={() => setLightboxImg(photo)}
                className="group relative h-64 rounded-2xl overflow-hidden border border-white/10 cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-black/55 backdrop-blur-md text-[#F5DC8B] border border-white/15">
                  {photo.tag}
                </span>
                <div className="absolute bottom-4 inset-x-4 flex items-end justify-between gap-2">
                  <p className="text-sm font-medium text-white leading-snug">
                    {photo.title}
                  </p>
                  <Expand className="w-4 h-4 text-white/75 shrink-0 group-hover:text-[#F5DC8B]" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal for Highlight Card */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full rounded-3xl glass-ocean overflow-hidden shadow-2xl border border-white/15 max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-64 sm:h-80">
                <img
                  src={selectedCard.image}
                  alt={selectedCard.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061828] via-transparent to-black/30" />
                <button
                  onClick={() => setSelectedCard(null)}
                  className="absolute top-4 right-4 h-10 w-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#E8C967]">
                    {selectedCard.emoji} {selectedCard.badge}
                  </span>
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white mt-1">
                    {selectedCard.title}
                  </h3>
                  <p className="text-sm text-teal-300 mt-1">{selectedCard.subtitle}</p>
                </div>
                <p className="text-slate-200 leading-relaxed">{selectedCard.description}</p>
                <div className="space-y-2">
                  {selectedCard.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-center gap-2.5 text-sm text-emerald-200 bg-white/5 px-4 py-2.5 rounded-xl border border-white/10"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-300 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
                {selectedCard.secondaryImages.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                    {selectedCard.secondaryImages.map((img) => (
                      <img
                        key={img}
                        src={img}
                        alt=""
                        className="h-28 w-full object-cover rounded-xl border border-white/10"
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox for Single Gallery Image */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div className="relative max-w-5xl w-full">
              <button
                onClick={() => setLightboxImg(null)}
                className="absolute -top-12 right-0 h-10 w-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxImg.src}
                alt={lightboxImg.title}
                className="w-full max-h-[80vh] object-contain rounded-2xl border border-white/15"
              />
              <p className="text-center text-sm text-slate-200 mt-3">
                {lightboxImg.title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
