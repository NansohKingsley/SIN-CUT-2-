import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  formatNaira,
  type Hairstyle,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../data/hairstyles';
import { StyleImage } from './StyleImage';

interface StyleShowcaseHeroProps {
  hairstyles: Hairstyle[];
  activeCut: Hairstyle;
  onSelectCut: (id: string) => void;
  onBookCut: (cut: Hairstyle) => void;
  onPreview3D: (cut: Hairstyle) => void;
}

const ORBIT_SPEED_RAD_PER_SEC = 0.11;
const HERO_PHRASE = 'Fresh Fades Brought To Your Door.';

export function StyleShowcaseHero({
  hairstyles,
  activeCut,
  onSelectCut,
  onBookCut,
  onPreview3D,
}: StyleShowcaseHeroProps) {
  const [isSpinning, setIsSpinning] = useState(true);
  const [hoveredIconId, setHoveredIconId] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const tileRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const angleRef = useRef<number>(-0.35);
  const lastFrameRef = useRef<number | null>(null);
  const isSpinningRef = useRef(isSpinning);
  const hoveredIdRef = useRef<string | null>(hoveredIconId);

  const activeIndex = hairstyles.findIndex((h) => h.id === activeCut.id);
  const orbitingCuts = hairstyles.filter((h) => h.id !== activeCut.id);

  useEffect(() => {
    isSpinningRef.current = isSpinning;
  }, [isSpinning]);

  useEffect(() => {
    hoveredIdRef.current = hoveredIconId;
  }, [hoveredIconId]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setIsSpinning(false);
    }
  }, []);

  // Gentle continuous 60fps orbit around the central portrait at every viewport width
  useEffect(() => {
    let rafId = 0;

    const layoutOrbit = (angle: number) => {
      const stage = stageRef.current;
      if (!stage) return;
      const w = stage.clientWidth;

      let rx: number;
      let ry: number;
      if (w < 400) {
        rx = Math.max(114, w * 0.37);
        ry = 124;
      } else if (w < 520) {
        rx = Math.max(128, w * 0.38);
        ry = 132;
      } else if (w < 960) {
        rx = Math.min(w * 0.39, 298);
        ry = 152;
      } else {
        rx = Math.min(w * 0.35, 400);
        ry = 164;
      }

      const count = orbitingCuts.length;
      for (let idx = 0; idx < count; idx += 1) {
        const el = tileRefs.current[idx];
        if (!el) continue;

        const theta = angle + (idx / count) * Math.PI * 2;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);

        const depth = (sinT + 1) / 2;
        const x = cosT * rx;
        const y = sinT * ry;
        const scale = 0.82 + depth * 0.22;
        const opacity = 0.85 + depth * 0.15;
        const tilt = cosT * -3.5;

        const zIndex = sinT > 0.38 ? 30 : 14;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${tilt.toFixed(2)}deg)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }
    };

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const dt = Math.min((now - lastFrameRef.current) / 1000, 0.05);
      lastFrameRef.current = now;

      if (isSpinningRef.current && hoveredIdRef.current === null) {
        angleRef.current += dt * ORBIT_SPEED_RAD_PER_SEC;
      }

      layoutOrbit(angleRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    tileRefs.current.length = orbitingCuts.length;
    layoutOrbit(angleRef.current);
    rafId = window.requestAnimationFrame(tick);

    const observer = new ResizeObserver(() => layoutOrbit(angleRef.current));
    if (stageRef.current) observer.observe(stageRef.current);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      lastFrameRef.current = null;
    };
  }, [orbitingCuts.length, activeCut.id]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (event.key === 'ArrowRight') {
        const next = hairstyles[(activeIndex + 1) % hairstyles.length];
        onSelectCut(next.id);
      } else if (event.key === 'ArrowLeft') {
        const prev = hairstyles[(activeIndex - 1 + hairstyles.length) % hairstyles.length];
        onSelectCut(prev.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, hairstyles, onSelectCut]);

  return (
    <section
      id="styles"
      aria-label="Sin Cut Langtang North interactive hairstyle showcase"
      className="relative overflow-hidden bg-[#0E0C09] pt-16 text-[#F6F2EA]"
    >
      {/* Warm luxury obsidian & gold radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(201, 142, 31, 0.23) 0%, rgba(120, 82, 20, 0.1) 44%, rgba(14, 12, 9, 0) 78%)',
        }}
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] flex-col justify-between px-5 pb-10 pt-8 sm:px-10 sm:pb-14 sm:pt-10 lg:px-16">
        {/* Top Handwriting Title (no cursor bar) */}
        <div className="relative z-30 mx-auto flex max-w-4xl flex-col items-center text-center">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#D7A23A] sm:text-[12px]">
            LANGTANG NORTH, PLATEAU STATE · HOME SERVICE ONLY
          </p>
          <h1
            aria-label={HERO_PHRASE}
            className="font-handwriting handwrite-reveal mt-3 inline-block px-1 text-[clamp(2.15rem,6vw,4.65rem)] font-bold leading-[1.12] tracking-[0.005em] text-[#F6F2EA]"
          >
            {HERO_PHRASE}
          </h1>
        </div>

        {/* Center Interactive Rolling Stage */}
        <div
          ref={stageRef}
          className="relative my-6 flex flex-1 min-h-[360px] sm:my-8 sm:min-h-[440px] lg:min-h-[490px] items-center justify-center"
        >
          {/* Delicate gold elliptical orbital path */}
          <svg
            aria-hidden="true"
            viewBox="0 0 900 400"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[315px] w-[96%] max-w-[920px] -translate-x-1/2 -translate-y-1/2 sm:h-[355px] lg:h-[395px]"
          >
            <ellipse
              cx="450"
              cy="200"
              rx="390"
              ry="164"
              fill="none"
              stroke="rgba(215, 162, 58, 0.28)"
              strokeWidth="1.2"
              strokeDasharray="5 7"
            />
          </svg>

          {/* Dominant Center Active Hairstyle Portrait — click to rotate on 360° real head */}
          <button
            type="button"
            onClick={() => onPreview3D(activeCut)}
            aria-label={`Preview ${activeCut.name} on 360° real head`}
            className="group relative z-20 w-[166px] cursor-pointer text-left transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFA330] sm:w-[224px] lg:w-[258px]"
          >
            <div
              key={activeCut.id}
              className="stage-reveal relative aspect-[3/4] w-full overflow-hidden rounded-[20px] border-2 border-[#D7A23A]/85 shadow-[0_32px_70px_-18px_rgba(0,0,0,0.88)] transition-shadow duration-200 group-hover:shadow-[0_36px_80px_-14px_rgba(223,163,48,0.45)]"
              style={{ backgroundColor: '#19150E' }}
            >
              <StyleImage
                src={activeCut.image}
                alt={activeCut.name}
                fallbackTitle={activeCut.name}
                fallbackBg="#1E180F"
                priority
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-[#F6F2EA]">
                <div className="min-w-0">
                  <p className="text-[10px] font-medium text-[#E4B452] tabular-nums">
                    {activeCut.index} / 06 · {activeCut.categoryLabel}
                  </p>
                  <p className="truncate font-editorial text-[17px] font-medium leading-tight">
                    {activeCut.shortLabel}
                  </p>
                </div>
                <span className="shrink-0 text-[13px] font-semibold text-[#F6F2EA] tabular-nums">
                  {formatNaira(activeCut.price)}
                </span>
              </div>
            </div>
          </button>

          {/* 5 SMALL Slow-Rolling Orbiting Hairstyle Icons */}
          <div aria-label="Click any rolling hairstyle to preview">
            {orbitingCuts.map((cut, idx) => {
              const isIconHovered = hoveredIconId === cut.id;
              return (
                <button
                  key={cut.id}
                  ref={(node) => {
                    tileRefs.current[idx] = node;
                  }}
                  type="button"
                  onClick={() => {
                    onSelectCut(cut.id);
                    onPreview3D(cut);
                  }}
                  onMouseEnter={() => setHoveredIconId(cut.id)}
                  onMouseLeave={() => setHoveredIconId((cur) => (cur === cut.id ? null : cur))}
                  onFocus={() => setHoveredIconId(cut.id)}
                  onBlur={() => setHoveredIconId((cur) => (cur === cut.id ? null : cur))}
                  aria-label={`Select ${cut.name}`}
                  className="group absolute left-1/2 top-1/2 flex w-[50px] sm:w-[68px] lg:w-[80px] cursor-pointer flex-col items-center gap-1 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98E1F] will-change-transform"
                >
                  <div
                    className={`relative aspect-[3/4] w-full overflow-hidden rounded-[12px] bg-[#1C1810] border-2 shadow-[0_14px_28px_-8px_rgba(0,0,0,0.75)] transition-[border-color,transform,box-shadow] duration-200 ${
                      isIconHovered
                        ? 'scale-110 border-[#E0A948] shadow-[0_18px_36px_-8px_rgba(201,142,31,0.55)]'
                        : 'border-[#F6F2EA]/75'
                    }`}
                  >
                    <StyleImage
                      src={cut.image}
                      alt={cut.name}
                      fallbackTitle={cut.shortLabel}
                      fallbackBg="#1C1810"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <span className="max-w-[94px] truncate rounded-[4px] bg-[#120F0A]/90 px-1.5 py-0.5 text-[10px] font-medium leading-tight text-[#F6F2EA] backdrop-blur-[2px]">
                    {cut.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="relative z-[38] mt-4 flex flex-col gap-5 border-t border-[#C98E1F]/22 pt-7">
          <div key={`${activeCut.id}-caption`} className="caption-reveal max-w-2xl">
            <p className="text-[14px] sm:text-[16px] leading-relaxed text-[#F6F2EA]/85">
              <strong className="font-bold text-[#F6F2EA]">
                Payment based on your location.
              </strong>
            </p>
            <p className="mt-1.5 text-[13px] sm:text-[14px] leading-relaxed text-[#F6F2EA]/75">
              Monday to Saturday · Home service strictly within Langtang North.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={() => onBookCut(activeCut)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] sm:w-auto sm:rounded-[6px] bg-[#C98E1F] px-6 py-3.5 sm:py-3 text-[14px] font-semibold text-[#120F09] whitespace-nowrap transition-colors duration-150 hover:bg-[#DFA330]"
              >
                <span>Book Your Time Slot</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-start">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-b border-[#F6F2EA]/40 pb-1 text-[14px] font-medium text-[#F6F2EA] tabular-nums whitespace-nowrap transition-colors hover:border-[#DFA330] hover:text-[#DFA330]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C98E1F]" aria-hidden="true" />
                  <span>{WHATSAPP_DISPLAY}</span>
                </a>

                <button
                  type="button"
                  onClick={() => onPreview3D(activeCut)}
                  className="cursor-pointer py-1 text-[13px] font-medium text-[#F6F2EA]/75 underline underline-offset-4 whitespace-nowrap transition-colors hover:text-[#DFA330]"
                >
                  360° head demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
