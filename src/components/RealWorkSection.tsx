import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, MessageCircle, X } from 'lucide-react';
import { type TouchEvent, useEffect, useRef, useState } from 'react';
import {
  type Hairstyle,
  type RealClientPhoto,
} from '../data/hairstyles';
import { StyleImage } from './StyleImage';

interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  group: 'real' | 'styles';
  badge: string;
  image: string;
  note: string;
  hairstyleId: string;
  serviceId: string;
}

interface RealWorkSectionProps {
  photos: RealClientPhoto[];
  hairstyles: Hairstyle[];
  onBookRealCut: (photo: RealClientPhoto) => void;
  onPreview3D: (item: {
    id: string;
    title: string;
    hairstyleId: string;
    serviceId: string;
    image: string;
    note: string;
  }) => void;
}

export function RealWorkSection({
  photos,
  hairstyles,
  onBookRealCut,
  onPreview3D,
}: RealWorkSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const realItems: GalleryItem[] = photos.map((photo) => ({
    id: photo.id,
    title: photo.title,
    subtitle: photo.styleLabel,
    group: 'real',
    badge: `Real client · ${photo.angle}`,
    image: photo.image,
    note: photo.note,
    hairstyleId: photo.hairstyleId,
    serviceId: photo.serviceId,
  }));

  const styleItems: GalleryItem[] = hairstyles
    .filter((cut) => cut.id !== 'drop-fade-beard')
    .map((cut) => ({
      id: `style-${cut.id}`,
      title: cut.name,
      subtitle: cut.categoryLabel,
      group: 'styles',
      badge: `Lookbook · ${cut.index}`,
      image: cut.image,
      note: cut.description,
      hairstyleId: cut.id,
      serviceId:
        cut.id === 'precision-buzz-lineup'
          ? 'buzz-lineup'
          : cut.id === 'burst-fade-twists'
          ? 'twist-fade'
          : 'signature-fade',
    }));

  const visibleItems = [...realItems, ...styleItems];
  const activeItem =
    lightboxIdx !== null && visibleItems[lightboxIdx] ? visibleItems[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIdx(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIdx((cur) =>
          cur === null ? null : (cur + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIdx((cur) =>
          cur === null ? null : (cur - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, visibleItems.length]);

  const handleBookItem = (item: GalleryItem) => {
    onBookRealCut({
      id: item.id,
      title: item.title,
      angle: item.badge,
      styleLabel: item.subtitle,
      hairstyleId: item.hairstyleId,
      serviceId: item.serviceId,
      price: 0,
      image: item.image,
      note: item.note,
    });
  };

  const handleWhatsAppCut = (item: GalleryItem) =>
    `https://wa.me/2349160070559?text=${encodeURIComponent(
      `Hello Selbol (Sin Cut), I saw "${item.title}" on your gallery wall and would like to book this cut at my home in Langtang North.`
    )}`;

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || lightboxIdx === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      setLightboxIdx((cur) => {
        if (cur === null) return null;
        return diff > 0
          ? (cur + 1) % visibleItems.length
          : (cur - 1 + visibleItems.length) % visibleItems.length;
      });
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="gallery"
      aria-label="Sin Cut Barbershop Lookbook Wall"
      className="relative scroll-mt-16 overflow-hidden border-t border-[#C98E1F]/25 bg-[#0D0A07] py-20 text-[#F6F2EA] sm:py-28 lg:py-36"
    >
      {/* Architectural vertical wood-slat barbershop wall texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(201,142,31,0.06) 0px, rgba(201,142,31,0.06) 1px, transparent 1px, transparent 44px)',
        }}
      />
      {/* Warm overhead brass shop spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 42% at 22% 8%, rgba(223,163,48,0.16) 0%, transparent 72%), radial-gradient(ellipse 55% 42% at 78% 12%, rgba(223,163,48,0.14) 0%, transparent 72%), radial-gradient(ellipse 80% 50% at 50% 88%, rgba(14,10,6,0.92) 0%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        {/* Full Framed Barbershop Poster Wall (Popped frames with brass plaques) */}
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-9 lg:grid-cols-4 lg:gap-11">
          {visibleItems.map((item, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <div
                key={item.id}
                className="group relative flex flex-col items-center"
              >
                {/* Tiny brass wall nail */}
                <span
                  aria-hidden="true"
                  className="mb-1.5 h-1.5 w-1.5 rounded-full bg-[#C98E1F]/70 shadow-[0_0_8px_rgba(223,163,48,0.55)]"
                />

                <div
                  className={`relative w-full rounded-[12px] bg-[#1C160E] p-2 sm:p-2.5 transition-all duration-300 ease-out ${
                    isSelected
                      ? '-translate-y-1 border-2 border-[#DFA330] shadow-[0_26px_55px_-14px_rgba(201,142,31,0.45)]'
                      : 'border border-[#C98E1F]/35 shadow-[0_20px_42px_-16px_rgba(0,0,0,0.9)] hover:-translate-y-2 hover:scale-[1.03] hover:border-[#DFA330] hover:shadow-[0_30px_62px_-14px_rgba(201,142,31,0.38)] active:scale-[0.98]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIdx(idx);
                      onPreview3D({
                        id: item.id,
                        title: item.title,
                        hairstyleId: item.hairstyleId,
                        serviceId: item.serviceId,
                        image: item.image,
                        note: item.note,
                      });
                    }}
                    aria-label={`Preview ${item.title} on 360° real head`}
                    className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFA330]"
                  >
                    {/* Warm glass sheen across frame */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[7px] bg-[#0B0906]">
                      <StyleImage
                        src={item.image}
                        alt={item.title}
                        fallbackTitle={item.title}
                        fallbackBg="#0B0906"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-white/10" />
                    </div>

                    {/* Brass Shop Plaque under each framed cut */}
                    <div className="mt-3 border-t border-[#C98E1F]/22 px-1.5 pb-1 pt-2.5 text-left">
                      <p className="truncate text-[10px] font-semibold tracking-[0.12em] text-[#DFA330]">
                        {item.badge.toUpperCase()}
                      </p>
                      <p className="mt-0.5 truncate font-editorial text-[16px] font-medium italic leading-snug text-[#F6F2EA] sm:text-[18px]">
                        {item.title}
                      </p>
                      <p className="truncate text-[11px] text-[#F6F2EA]/58">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>

                  {/* Fullscreen photo zoom trigger */}
                  <button
                    type="button"
                    aria-label={`Open full view of ${item.title}`}
                    onClick={() => setLightboxIdx(idx)}
                    className="absolute right-4 top-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#F6F2EA]/25 bg-black/60 text-[#F6F2EA] opacity-0 backdrop-blur-xs transition-opacity duration-200 hover:border-[#DFA330] hover:text-[#DFA330] focus-visible:opacity-100 group-hover:opacity-100"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Barbershop Mirror Lightbox (with touch swipe + Prev/Next) */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-8"
        >
          <button
            type="button"
            aria-label="Close photo viewer"
            onClick={() => setLightboxIdx(null)}
            className="absolute inset-0 cursor-pointer bg-black/88 backdrop-blur-md"
          />
          <div className="relative z-10 grid max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-[20px] border-2 border-[#C98E1F]/55 bg-[#15110B] text-[#F6F2EA] shadow-[0_40px_100px_-10px_rgba(0,0,0,0.95)] sm:grid-cols-12 sm:overflow-hidden">
            <div className="relative aspect-[4/5] max-h-[54svh] w-full bg-[#090705] sm:col-span-7 sm:aspect-auto sm:max-h-none sm:min-h-[520px]">
              <StyleImage
                src={activeItem.image}
                alt={activeItem.title}
                fallbackTitle={activeItem.title}
                className="h-full w-full object-cover object-center"
              />
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + visibleItems.length) % visibleItems.length
                  )
                }
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C98E1F]/40 bg-black/65 text-white backdrop-blur-xs transition-colors hover:bg-[#C98E1F] hover:text-[#120F09]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % visibleItems.length)
                }
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C98E1F]/40 bg-black/65 text-white backdrop-blur-xs transition-colors hover:bg-[#C98E1F] hover:text-[#120F09]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col justify-between p-5 sm:col-span-5 sm:p-7">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#DFA330]">
                    {activeItem.badge.toUpperCase()}
                  </p>
                  <button
                    type="button"
                    aria-label="Close"
                    onClick={() => setLightboxIdx(null)}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F6F2EA]/20 text-[#F6F2EA] hover:border-[#DFA330] hover:text-[#DFA330]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <h3 className="mt-2 font-editorial text-[30px] font-semibold italic leading-tight text-[#F6F2EA]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[#DFA330]">
                  {activeItem.subtitle}
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-[#F6F2EA]/76">
                  {activeItem.note}
                </p>
                <p className="mt-4 text-[12px] text-[#F6F2EA]/56">
                  Home visit strictly within Langtang North · Payment based on your location.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const chosen = activeItem;
                    setLightboxIdx(null);
                    handleBookItem(chosen);
                  }}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#C98E1F] px-5 py-3.5 text-[14px] font-semibold text-[#120F09] transition-colors hover:bg-[#DFA330]"
                >
                  <span>Book this exact cut</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={handleWhatsAppCut(activeItem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-[#C98E1F]/40 bg-[#1C160F] px-5 py-3 text-[13px] font-semibold text-[#F6F2EA] transition-colors hover:border-[#DFA330] hover:text-[#DFA330]"
                >
                  <MessageCircle className="h-4 w-4 text-[#DFA330]" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
                <p className="pt-1 text-center text-[11px] text-[#F6F2EA]/50 tabular-nums">
                  Wall frame {lightboxIdx + 1} of {visibleItems.length} · Swipe left or right
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
