import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  X,
} from 'lucide-react';
import { BROCHURE_PAGES, EVENT_INFO } from '../data/eventData';

interface BrochureModalProps {
  open: boolean;
  onClose: () => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({ open, onClose }) => {
  const [pageIdx, setPageIdx] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight')
        setPageIdx((p) => (p + 1) % BROCHURE_PAGES.length);
      if (e.key === 'ArrowLeft')
        setPageIdx((p) => (p - 1 + BROCHURE_PAGES.length) % BROCHURE_PAGES.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const current = BROCHURE_PAGES[pageIdx];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col justify-between p-3 sm:p-6"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl glass-ocean"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#E8C967]">
                BROCHURE CHƯƠNG TRÌNH GỐC • TRANG {pageIdx + 1}/{BROCHURE_PAGES.length}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white">
                {current.title}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={EVENT_INFO.localPdfUrl}
                download="Chuong-Trinh-Team-Building-Tre-Em-Viet-Ho-Tram.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D4AF37] text-[#04121F] text-xs font-bold hover:brightness-110"
              >
                <Download className="w-3.5 h-3.5" />
                Tải PDF
              </a>
              <a
                href={EVENT_INFO.googleDriveUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/18"
              >
                <span>Drive Gốc</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={onClose}
                className="h-9 w-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Slide Viewer */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full mx-auto my-3 flex-1 flex items-center justify-center min-h-0"
          >
            <button
              onClick={() =>
                setPageIdx(
                  (p) => (p - 1 + BROCHURE_PAGES.length) % BROCHURE_PAGES.length
                )
              }
              className="absolute left-2 z-10 h-11 w-11 rounded-full bg-black/65 hover:bg-[#D4AF37] text-white hover:text-[#04121F] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Trang trước"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.img
              key={current.src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              src={current.src}
              alt={current.title}
              className="max-h-[68vh] w-auto max-w-full object-contain rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] border border-white/15"
            />

            <button
              onClick={() => setPageIdx((p) => (p + 1) % BROCHURE_PAGES.length)}
              className="absolute right-2 z-10 h-11 w-11 rounded-full bg-black/65 hover:bg-[#D4AF37] text-white hover:text-[#04121F] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Trang tiếp"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Thumbnail Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full mx-auto grid grid-cols-6 gap-2"
          >
            {BROCHURE_PAGES.map((b, idx) => (
              <button
                key={b.page}
                onClick={() => setPageIdx(idx)}
                className={`relative rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  idx === pageIdx
                    ? 'border-[#D4AF37] scale-105 shadow-lg'
                    : 'border-white/15 opacity-55 hover:opacity-90'
                }`}
              >
                <img
                  src={b.src}
                  alt={`Trang ${b.page}`}
                  className="h-12 sm:h-16 w-full object-cover"
                />
                <span className="absolute bottom-1 right-1 px-1.5 py-0.2 rounded bg-black/75 text-[10px] font-bold text-white">
                  {b.page}
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
