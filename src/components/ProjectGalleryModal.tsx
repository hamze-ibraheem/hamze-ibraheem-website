import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

interface ProjectGalleryModalProps {
  project: any | null;
  onClose: () => void;
}

export function ProjectGalleryModal({ project, onClose }: ProjectGalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images: string[] = project?.gallery || [];

  useEffect(() => {
    setCurrentIndex(0);
  }, [project?.name]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && images.length > 1) {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }
      if (e.key === "ArrowLeft" && images.length > 1) {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, images.length, onClose]);

  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  const goNext = () => setCurrentIndex((prev) => (prev + 1) % images.length);

  return (
    <AnimatePresence>
      {project && images.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} gallery`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92vh] bg-bg-card border border-border-hover rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-border-app bg-black/40">
              <div className="min-w-0">
                <h3 className="text-lg sm:text-xl font-bold text-text-strong truncate">
                  {project.name}
                </h3>
                <p className="text-xs text-text-muted mt-1 line-clamp-2">
                  {project.description}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[11px] font-mono text-text-secondary bg-white/5 border border-border-hover px-2.5 py-1 rounded">
                  {currentIndex + 1} / {images.length}
                </span>
                <button
                  onClick={onClose}
                  aria-label="Close gallery"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-border-hover text-text-secondary hover:text-text-strong transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Main Slideshow Stage */}
            <div className="relative flex-1 min-h-[260px] bg-[#05070c] flex items-center justify-center overflow-hidden p-3 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.img
                  key={images[currentIndex]}
                  src={images[currentIndex]}
                  alt={`${project.name} slide ${currentIndex + 1}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="max-h-[58vh] w-auto max-w-full object-contain rounded-lg shadow-xl border border-white/5"
                />
              </AnimatePresence>

              {images.length > 1 && (
                <>
                  <button
                    onClick={goPrev}
                    aria-label="Previous slide"
                    className="absolute start-3 sm:start-5 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-blue-600/90 border border-white/15 text-white transition-all cursor-pointer"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    onClick={goNext}
                    aria-label="Next slide"
                    className="absolute end-3 sm:end-5 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-blue-600/90 border border-white/15 text-white transition-all cursor-pointer"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            {/* Footer: Thumbnails & Link */}
            <div className="px-6 py-4 border-t border-border-app bg-black/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {images.length > 1 ? (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {images.map((img, idx) => (
                    <button
                      key={img}
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`View slide ${idx + 1}`}
                      className={`relative shrink-0 w-16 h-10 rounded overflow-hidden border-2 transition-all cursor-pointer ${
                        idx === currentIndex
                          ? "border-blue-500 scale-105"
                          : "border-white/10 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {project.tags?.map((tag: string) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono bg-white/5 border border-border-hover text-text-secondary px-2.5 py-1 rounded"
                    >
                      #{tag.replace(/\s+/g, "")}
                    </span>
                  ))}
                </div>
              )}

              {project.links?.[0]?.url && (
                <a
                  href={project.links[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest transition-colors shrink-0"
                >
                  {project.links[0].label || "View Project"}
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
