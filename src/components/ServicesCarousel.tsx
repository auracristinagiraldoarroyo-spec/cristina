import {useCallback, useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {X, ZoomIn} from 'lucide-react';
import {ArtworkItem, SERVICE_SLIDES, ServiceSlide} from '../data/portfolioData';

export default function ServicesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [lightboxItem, setLightboxItem] = useState<{
    artwork: ArtworkItem;
    serviceTitle: string;
  } | null>(null);
  const touchStartX = useRef<number | null>(null);

  const total = SERVICE_SLIDES.length;
  const currentSlide: ServiceSlide = SERVICE_SLIDES[activeIndex];

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleSelectIndex = (targetIdx: number) => {
    if (targetIdx === activeIndex) return;
    setDirection(targetIdx > activeIndex ? 1 : -1);
    setActiveIndex(targetIdx);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxItem) {
        if (e.key === 'Escape') {
          setLightboxItem(null);
        }
        return;
      }
      const sectionEl = document.getElementById('servicios');
      if (!sectionEl) return;
      const rect = sectionEl.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
      if (!inView) return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, lightboxItem]);

  return (
    <section
      id="servicios"
      aria-label="Servicios y portafolio"
      className="relative overflow-hidden bg-black py-12 sm:py-16 lg:py-20 text-white"
    >
      {/* Subtle dark organic curve background matching PDF */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full select-none opacity-60"
      >
        <path
          d="M -60,260 C 210,110 420,40 620,160 C 810,275 960,110 1190,40 C 1320,0 1440,60 1500,150"
          fill="none"
          stroke="#121212"
          strokeWidth="42"
          strokeLinecap="round"
        />
        <path
          d="M 80,740 C 290,560 470,690 690,620 C 920,545 1130,680 1480,520"
          fill="none"
          stroke="#101010"
          strokeWidth="36"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-3 sm:px-8 lg:px-12">
        {/* Carousel Stage: ONE service card at a time flanked by crisp white triangle arrows */}
        <div
          className="relative flex items-center justify-center gap-2 sm:gap-6 lg:gap-10"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const deltaX = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(deltaX) > 48) {
              if (deltaX < 0) handleNext();
              else handlePrev();
            }
          }}
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Servicio anterior"
            className="group shrink-0 flex h-12 w-10 sm:h-16 sm:w-14 items-center justify-center cursor-pointer rounded-xl transition-transform duration-150 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84E8A]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 28"
              className="h-6 w-5 sm:h-8 sm:w-7 fill-white transition-colors duration-150 group-hover:fill-[#E84E8A]"
            >
              <polygon points="22,2 2,14 22,26" />
            </svg>
          </button>

          {/* Single Centered Grey Service Card (#9E9E9E) */}
          <div className="w-full max-w-[780px] overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={currentSlide.id}
                initial={{opacity: 0, x: direction * 48}}
                animate={{opacity: 1, x: 0}}
                exit={{opacity: 0, x: direction * -48}}
                transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
                className="relative rounded-[28px] sm:rounded-[38px] bg-[#9E9E9E] px-5 py-7 sm:px-10 sm:py-10 shadow-2xl min-h-[480px] sm:min-h-[590px] flex flex-col justify-between"
              >
                {/* Subtle organic background curve inside the grey card matching PDF */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 700"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full rounded-[28px] sm:rounded-[38px] opacity-25"
                >
                  <path
                    d="M -40,220 C 120,380 420,110 640,260"
                    fill="none"
                    stroke="#7E7E7E"
                    strokeWidth="26"
                  />
                  <path
                    d="M -20,560 C 190,410 380,680 620,490"
                    fill="none"
                    stroke="#7E7E7E"
                    strokeWidth="22"
                  />
                </svg>

                {/* Header of the active service card */}
                <div className="relative z-10 text-center mb-5 sm:mb-7">
                  <h2 className="font-tech scanline-fill text-2xl sm:text-4xl tracking-[0.06em] text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)] text-balance">
                    {currentSlide.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm font-medium text-[#1F1F1F] max-w-md mx-auto">
                    {currentSlide.subtitle}
                  </p>
                </div>

                {/* Artwork Showcase Layouts tailored to each of the 4 PDF sections */}
                <div className="relative z-10 flex-1 flex items-center justify-center">
                  {currentSlide.layout === 'single-tall' && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxItem({
                          artwork: currentSlide.artworks[0],
                          serviceTitle: currentSlide.title,
                        })
                      }
                      className="group relative flex items-center justify-center cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      aria-label={`Ampliar ${currentSlide.artworks[0].title}`}
                    >
                      <img
                        src={currentSlide.artworks[0].image}
                        alt={currentSlide.artworks[0].alt}
                        referrerPolicy="no-referrer"
                        className="max-h-[390px] sm:max-h-[470px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                      <span className="pointer-events-none absolute bottom-2 right-2 flex items-center gap-1 rounded-lg bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                        Ampliar
                      </span>
                    </button>
                  )}

                  {currentSlide.layout === 'two-stack' && (
                    <div className="grid w-full grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 items-center justify-items-center">
                      {currentSlide.artworks.map((art) => (
                        <button
                          key={art.id}
                          type="button"
                          onClick={() =>
                            setLightboxItem({
                              artwork: art,
                              serviceTitle: currentSlide.title,
                            })
                          }
                          aria-label={`Ampliar ${art.title}`}
                          className="group relative flex flex-col items-center cursor-zoom-in rounded-xl p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          <img
                            src={art.image}
                            alt={art.alt}
                            referrerPolicy="no-referrer"
                            className="max-h-[300px] sm:max-h-[380px] w-auto rounded-lg object-contain shadow-lg transition-transform duration-200 group-hover:scale-[1.03]"
                          />
                          <span className="mt-2.5 text-xs font-semibold text-[#181818] group-hover:text-black">
                            {art.client}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {currentSlide.layout === 'wide-center' && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxItem({
                          artwork: currentSlide.artworks[0],
                          serviceTitle: currentSlide.title,
                        })
                      }
                      aria-label={`Ampliar ${currentSlide.artworks[0].title}`}
                      className="group relative flex flex-col items-center justify-center cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      <img
                        src={currentSlide.artworks[0].image}
                        alt={currentSlide.artworks[0].alt}
                        referrerPolicy="no-referrer"
                        className="max-h-[350px] sm:max-h-[430px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                      <span className="mt-3 text-xs font-semibold text-[#181818]">
                        {currentSlide.artworks[0].title} · Clic para ampliar troquel
                      </span>
                    </button>
                  )}

                  {currentSlide.layout === 'collage-three' && (
                    <div className="grid w-full grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 items-center">
                      <div className="sm:col-span-6 flex justify-center">
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxItem({
                              artwork: currentSlide.artworks[0],
                              serviceTitle: currentSlide.title,
                            })
                          }
                          aria-label={`Ampliar ${currentSlide.artworks[0].title}`}
                          className="group relative cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-white"
                        >
                          <img
                            src={currentSlide.artworks[0].image}
                            alt={currentSlide.artworks[0].alt}
                            referrerPolicy="no-referrer"
                            className="max-h-[240px] sm:max-h-[260px] w-auto rounded-md object-contain shadow-lg transition-transform duration-200 group-hover:scale-[1.03]"
                          />
                        </button>
                      </div>
                      <div className="sm:col-span-6 sm:row-span-2 flex justify-center">
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxItem({
                              artwork: currentSlide.artworks[1],
                              serviceTitle: currentSlide.title,
                            })
                          }
                          aria-label={`Ampliar ${currentSlide.artworks[1].title}`}
                          className="group relative cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-white"
                        >
                          <img
                            src={currentSlide.artworks[1].image}
                            alt={currentSlide.artworks[1].alt}
                            referrerPolicy="no-referrer"
                            className="max-h-[280px] sm:max-h-[370px] w-auto rounded-md object-contain shadow-lg transition-transform duration-200 group-hover:scale-[1.03]"
                          />
                        </button>
                      </div>
                      <div className="sm:col-span-6 flex justify-center">
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxItem({
                              artwork: currentSlide.artworks[2],
                              serviceTitle: currentSlide.title,
                            })
                          }
                          aria-label={`Ampliar ${currentSlide.artworks[2].title}`}
                          className="group relative cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-white"
                        >
                          <img
                            src={currentSlide.artworks[2].image}
                            alt={currentSlide.artworks[2].alt}
                            referrerPolicy="no-referrer"
                            className="max-h-[155px] sm:max-h-[175px] w-auto rounded-md object-contain shadow-lg transition-transform duration-200 group-hover:scale-[1.03]"
                          />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card footer hint */}
                <div className="relative z-10 mt-5 flex items-center justify-between text-[11px] sm:text-xs font-medium text-[#242424] tabular-nums">
                  <span>
                    0{activeIndex + 1} / 0{total}
                  </span>
                  <span>Toca una pieza para ver en detalle</span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Siguiente servicio"
            className="group shrink-0 flex h-12 w-10 sm:h-16 sm:w-14 items-center justify-center cursor-pointer rounded-xl transition-transform duration-150 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84E8A]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 28"
              className="h-6 w-5 sm:h-8 sm:w-7 fill-white transition-colors duration-150 group-hover:fill-[#E84E8A]"
            >
              <polygon points="2,2 22,14 2,26" />
            </svg>
          </button>
        </div>

        {/* Clean editorial index selector under the carousel */}
        <div
          role="tablist"
          aria-label="Categorías de servicios"
          className="mt-7 sm:mt-9 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-7"
        >
          {SERVICE_SLIDES.map((slide, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectIndex(idx)}
                className={`font-tech cursor-pointer whitespace-nowrap shrink-0 text-xs sm:text-sm tracking-[0.05em] pb-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84E8A] ${
                  selected
                    ? 'border-[#E84E8A] text-[#E84E8A]'
                    : 'border-transparent text-white/60 hover:text-white'
                }`}
              >
                <span className="tabular-nums mr-1.5">0{idx + 1}.</span>
                {slide.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* High-Resolution Artwork Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.artwork.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{opacity: 0, scale: 0.96}}
              animate={{opacity: 1, scale: 1}}
              exit={{opacity: 0, scale: 0.96}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl bg-[#181818] border border-white/15 p-5 sm:p-8 text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Cerrar vista ampliada"
                className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-white hover:bg-[#E84E8A] transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="pr-12">
                <p className="text-xs font-medium text-[#E84E8A]">
                  {lightboxItem.serviceTitle} · {lightboxItem.artwork.client}
                </p>
                <h3 className="mt-1 text-lg sm:text-2xl font-bold text-white">
                  {lightboxItem.artwork.title}
                </h3>
              </div>

              <div className="mt-5 flex items-center justify-center rounded-xl bg-[#9E9E9E] p-4 sm:p-6 max-h-[60vh] overflow-auto">
                <img
                  src={lightboxItem.artwork.image}
                  alt={lightboxItem.artwork.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[54vh] w-auto object-contain rounded-md"
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-white/80">
                {lightboxItem.artwork.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
