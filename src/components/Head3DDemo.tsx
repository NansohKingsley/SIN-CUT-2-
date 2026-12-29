import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  type CameraViewKey,
  type HeadStylePreset,
  type QuadrantSpec,
  STUDIO_PRESETS,
} from './headPresets';

interface Head3DDemoProps {
  preset: HeadStylePreset;
  selectionTrigger: number;
  onBookActiveStyle: () => void;
}

const VIEW_ANGLES: Record<CameraViewKey, number> = {
  front: 0,
  right: 90,
  back: 180,
  left: 270,
};

const VIEW_LABELS: Array<{ key: CameraViewKey; label: string }> = [
  { key: 'front', label: 'Front' },
  { key: 'left', label: 'Left Fade' },
  { key: 'right', label: 'Right Fade' },
  { key: 'back', label: 'Back Nape' },
];

// Trim 1.2% off every quadrant edge so zero divider seams ever show
const TRIM_WIDTH_PCT = 210.084;
const TRIM_OFFSET_START = -2.521;
const TRIM_OFFSET_END = -107.563;

function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function shortestAngleDiff(target: number, current: number): number {
  const diff = normalizeDeg(target) - normalizeDeg(current);
  if (diff > 180) return diff - 360;
  if (diff < -180) return diff + 360;
  return diff;
}

function computeViewWeights(angleDeg: number): Record<CameraViewKey, number> {
  const a = normalizeDeg(angleDeg);
  const weightFor = (center: number) => {
    const d = Math.abs(shortestAngleDiff(center, a));
    if (d >= 90) return 0;
    // Smooth cosine crossfade between adjacent real studio photos
    return Math.pow(Math.cos((d / 90) * (Math.PI / 2)), 1.35);
  };
  return {
    front: weightFor(0),
    right: weightFor(90),
    back: weightFor(180),
    left: weightFor(270),
  };
}

function getNearestView(angleDeg: number): CameraViewKey {
  const a = normalizeDeg(angleDeg);
  if (a >= 315 || a < 45) return 'front';
  if (a >= 45 && a < 135) return 'right';
  if (a >= 135 && a < 225) return 'back';
  return 'left';
}

function QuadrantFrame({
  sheetUrl,
  quadrant,
  opacity,
  alt,
  depthShift,
}: {
  sheetUrl: string;
  quadrant: QuadrantSpec;
  opacity: number;
  alt: string;
  depthShift: number;
}) {
  if (opacity <= 0.01) return null;

  const leftPct = quadrant.col === 0 ? TRIM_OFFSET_START : TRIM_OFFSET_END;
  const topPct = quadrant.row === 0 ? TRIM_OFFSET_START : TRIM_OFFSET_END;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden will-change-[opacity,transform]"
      style={{
        opacity,
        transform: `translate3d(${depthShift.toFixed(2)}px, 0, 0) scale(${(
          0.98 +
          opacity * 0.02
        ).toFixed(4)})`,
      }}
    >
      <div className={quadrant.mirror ? 'relative h-full w-full -scale-x-100' : 'relative h-full w-full'}>
        <img
          src={sheetUrl}
          alt={alt}
          draggable={false}
          referrerPolicy="no-referrer"
          className="absolute max-w-none select-none"
          style={{
            width: `${TRIM_WIDTH_PCT}%`,
            height: `${TRIM_WIDTH_PCT}%`,
            left: `${leftPct}%`,
            top: `${topPct}%`,
          }}
        />
      </div>
    </div>
  );
}

export function Head3DDemo({
  preset,
  selectionTrigger,
  onBookActiveStyle,
}: Head3DDemoProps) {
  const [angle, setAngle] = useState<number>(VIEW_ANGLES[preset.idealCamera]);
  const [autoSpin, setAutoSpin] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dockOpen, setDockOpen] = useState<boolean>(true);
  const [scanKey, setScanKey] = useState<number>(0);

  const angleRef = useRef<number>(VIEW_ANGLES[preset.idealCamera]);
  const targetAngleRef = useRef<number | null>(null);
  const draggingRef = useRef<boolean>(false);
  const pointerStartXRef = useRef<number>(0);
  const pointerStartAngleRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const lastMoveTimeRef = useRef<number>(0);
  const lastMoveXRef = useRef<number>(0);
  const idleTimerRef = useRef<number | null>(null);
  const userPausedRef = useRef<boolean>(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const clearIdleTimer = () => {
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  };

  const scheduleAutoTurn = () => {
    clearIdleTimer();
    if (userPausedRef.current) return;
    idleTimerRef.current = window.setTimeout(() => {
      idleTimerRef.current = null;
      if (!draggingRef.current && !userPausedRef.current) {
        setAutoSpin(true);
      }
    }, 3500);
  };

  useEffect(() => {
    return () => clearIdleTimer();
  }, []);

  // Preload all 6 real studio turnaround sheets only when scrolled near the 360° studio
  useEffect(() => {
    const el = document.getElementById('studio-3d');
    if (!el || typeof IntersectionObserver === 'undefined') return;
    let loaded = false;
    const preloadAll = () => {
      if (loaded) return;
      loaded = true;
      STUDIO_PRESETS.forEach((p) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = p.sheetUrl;
      });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          preloadAll();
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Hold the selected cut's ideal angle, sweep gold scan beam, then auto-turn after 3.5s
  useEffect(() => {
    targetAngleRef.current = VIEW_ANGLES[preset.idealCamera];
    userPausedRef.current = false;
    setAutoSpin(false);
    setScanKey((k) => k + 1);
    scheduleAutoTurn();
  }, [preset.kind, preset.title, preset.idealCamera, selectionTrigger]);

  // Smooth animation loop (auto-spin, camera snap easing, drag inertia)
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      let next = angleRef.current;

      if (!draggingRef.current) {
        if (targetAngleRef.current !== null) {
          const diff = shortestAngleDiff(targetAngleRef.current, next);
          if (Math.abs(diff) < 0.35) {
            next = targetAngleRef.current;
            targetAngleRef.current = null;
          } else {
            next += diff * Math.min(1, dt * 6.5);
          }
        } else if (Math.abs(velocityRef.current) > 0.8) {
          next += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.08, dt);
        } else if (autoSpin && !prefersReduced) {
          next += dt * 26;
        }

        if (next !== angleRef.current) {
          angleRef.current = next;
          setAngle(next);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoSpin]);

  const weights = useMemo(() => computeViewWeights(angle), [angle]);
  const activeView = getNearestView(angle);
  const normAngle = normalizeDeg(angle);

  // Subtle 3D tilt illusion synced to rotation phase
  const tiltY = Math.sin((normAngle * Math.PI) / 180) * 6.5;
  const spotX = 50 + Math.sin((normAngle * Math.PI) / 180) * 20;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    clearIdleTimer();
    draggingRef.current = true;
    targetAngleRef.current = null;
    velocityRef.current = 0;
    pointerStartXRef.current = e.clientX;
    pointerStartAngleRef.current = angleRef.current;
    lastMoveTimeRef.current = performance.now();
    lastMoveXRef.current = e.clientX;
    userPausedRef.current = false;
    setIsDragging(true);
    setAutoSpin(false);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - pointerStartXRef.current;
    const nextAngle = pointerStartAngleRef.current + dx * 0.65;

    const now = performance.now();
    const dt = Math.max(0.008, (now - lastMoveTimeRef.current) / 1000);
    const stepDx = e.clientX - lastMoveXRef.current;
    velocityRef.current = (stepDx * 0.65) / dt;
    lastMoveTimeRef.current = now;
    lastMoveXRef.current = e.clientX;

    angleRef.current = nextAngle;
    setAngle(nextAngle);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already ended
    }
    scheduleAutoTurn();
  };

  const handleCameraView = (view: CameraViewKey) => {
    targetAngleRef.current = VIEW_ANGLES[view];
    velocityRef.current = 0;
    userPausedRef.current = false;
    setAutoSpin(false);
    scheduleAutoTurn();
  };

  const stepAngle = (delta: number) => {
    const base = VIEW_ANGLES[activeView];
    targetAngleRef.current = normalizeDeg(base + delta);
    velocityRef.current = 0;
    userPausedRef.current = false;
    setAutoSpin(false);
    scheduleAutoTurn();
  };

  const handleReplayScan = () => {
    targetAngleRef.current = VIEW_ANGLES[preset.idealCamera];
    velocityRef.current = 0;
    userPausedRef.current = false;
    setAutoSpin(false);
    setScanKey((k) => k + 1);
    scheduleAutoTurn();
  };

  const whatsappUrl = `https://wa.me/2349160070559?text=${encodeURIComponent(
    `Hello Selbol (Sin Cut), I just viewed "${preset.title}" on the 360° real head demo and want to book it at my home in Langtang North.`
  )}`;

  return (
    <section
      id="studio-3d"
      aria-label="Interactive 360° Real Head Haircut Preview"
      className="relative scroll-mt-16 overflow-hidden border-t border-[#C98E1F]/28 bg-[#0E0B07] text-[#F6F2EA]"
    >
      {/* Dedicated Top Header Bar — keeps face & MusicPlayer completely unobstructed */}
      <div className="border-b border-[#C98E1F]/18 bg-[#120E09]/96 px-5 py-6 pr-32 sm:px-10 sm:py-7 md:pr-10 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#DFA330]">
              360° Real Head Studio · Drag to Turn
            </p>
            <h2 className="mt-0.5 truncate font-editorial text-[26px] font-semibold italic leading-tight text-[#F6F2EA] sm:text-[32px]">
              {preset.title}
            </h2>
            <p className="mt-0.5 text-[13px] text-[#F6F2EA]/72">{preset.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Interactive Real-Head 360° Turntable Stage */}
      <div className="relative flex min-h-[580px] w-full flex-col items-center justify-between overflow-hidden bg-[#0E0B07] pb-28 pt-6 sm:min-h-[680px] sm:pt-10 md:pb-16">
        {/* Dynamic warm barbershop overhead spotlight synced to rotation */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 56% 58% at ${spotX.toFixed(
              1
            )}% 36%, rgba(201,142,31,0.22) 0%, rgba(201,142,31,0.06) 44%, rgba(14,11,7,0) 76%)`,
          }}
        />

        {/* Drag area with 3D perspective stage */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: 'pan-y', perspective: '1200px' }}
          className={`relative mt-4 flex w-full max-w-[1100px] flex-1 select-none items-center justify-center px-4 sm:mt-6 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          role="region"
          aria-label={`Drag left or right to rotate ${preset.title} 360 degrees`}
        >
          {/* Quick side arrows */}
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => stepAngle(-90)}
            aria-label="Turn head left"
            className="absolute left-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C98E1F]/35 bg-[#16110B]/88 text-[#DFA330] transition-colors hover:border-[#DFA330] hover:bg-[#1F180F] sm:left-6 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => stepAngle(90)}
            aria-label="Turn head right"
            className="absolute right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C98E1F]/35 bg-[#16110B]/88 text-[#DFA330] transition-colors hover:border-[#DFA330] hover:bg-[#1F180F] sm:right-6 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* 3D Tilted Real Human Head Frame */}
          <div className="relative flex flex-col items-center">
            <div
              className="relative aspect-square w-[min(86vw,390px)] overflow-hidden rounded-[22px] sm:w-[440px] md:w-[470px]"
              style={{
                transform: `rotateY(${tiltY.toFixed(2)}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Four real photographic angles blended smoothly */}
              <QuadrantFrame
                sheetUrl={preset.sheetUrl}
                quadrant={preset.quadrants.front}
                opacity={weights.front}
                alt={`${preset.title} front view`}
                depthShift={weights.right * -8 + weights.left * 8}
              />
              <QuadrantFrame
                sheetUrl={preset.sheetUrl}
                quadrant={preset.quadrants.right}
                opacity={weights.right}
                alt={`${preset.title} right side fade view`}
                depthShift={weights.front * 8 + weights.back * -8}
              />
              <QuadrantFrame
                sheetUrl={preset.sheetUrl}
                quadrant={preset.quadrants.back}
                opacity={weights.back}
                alt={`${preset.title} back nape view`}
                depthShift={weights.right * 8 + weights.left * -8}
              />
              <QuadrantFrame
                sheetUrl={preset.sheetUrl}
                quadrant={preset.quadrants.left}
                opacity={weights.left}
                alt={`${preset.title} left side fade view`}
                depthShift={weights.front * -8 + weights.back * 8}
              />

              {/* Seamless radial feather into studio obsidian backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 72% at 50% 47%, rgba(14,11,7,0) 56%, rgba(14,11,7,0.58) 82%, #0E0B07 100%)',
                }}
              />
              {/* Bottom shoulder dissolve */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
                style={{
                  background:
                    'linear-gradient(to top, #0E0B07 0%, rgba(14,11,7,0.72) 45%, rgba(14,11,7,0) 100%)',
                }}
              />

              {/* Golden hairline scan sweep on cut selection / replay */}
              {scanKey > 0 && (
                <div
                  key={scanKey}
                  aria-hidden="true"
                  className="head-scan-beam pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-transparent via-[#DFA330]/35 to-transparent"
                >
                  <div className="mx-auto mt-8 h-[2px] w-4/5 rounded-full bg-gradient-to-r from-transparent via-[#F7D78E] to-transparent shadow-[0_0_20px_3px_rgba(223,163,48,0.85)]" />
                </div>
              )}
            </div>

            {/* Rotating 3D Golden Turntable Ring under shoulders */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative -mt-8 h-16 w-[min(90vw,410px)] sm:-mt-10 sm:w-[460px]"
              style={{ perspective: '680px' }}
            >
              <div
                className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C98E1F]/55 sm:h-[340px] sm:w-[340px]"
                style={{
                  transform: `rotateX(78deg) rotateZ(${(-normAngle).toFixed(1)}deg)`,
                  boxShadow:
                    '0 0 36px rgba(201,142,31,0.28), inset 0 0 28px rgba(201,142,31,0.16)',
                }}
              >
                <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5D27E] shadow-[0_0_12px_#DFA330]" />
                <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#C98E1F]/80" />
                <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C98E1F]/80" />
                <span className="absolute right-0 top-1/2 h-2 w-2 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C98E1F]/80" />
              </div>
              <p className="absolute inset-x-0 bottom-0 text-center text-[11px] font-medium tracking-[0.16em] text-[#DFA330]/85 tabular-nums">
                {VIEW_LABELS.find((v) => v.key === activeView)?.label.toUpperCase()} ·{' '}
                {Math.round(normAngle)}°
              </p>
            </div>
          </div>
        </div>

        {/* Highlight note */}
        <p className="mx-auto mt-6 max-w-xl px-6 text-center text-[13px] leading-relaxed text-[#F6F2EA]/72 sm:text-[14px]">
          {preset.highlight}
        </p>

        {/* Collapsible Unified Studio Control Dock */}
        <div className="mt-8 flex w-full max-w-[960px] flex-col items-center px-4 sm:mt-10 sm:px-6">
          <button
            type="button"
            onClick={() => setDockOpen((prev) => !prev)}
            className="mb-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C98E1F]/40 bg-[#14100B] px-4 py-1.5 text-[11px] font-semibold text-[#DFA330] transition-colors hover:border-[#DFA330] hover:text-[#F6F2EA]"
          >
            {dockOpen ? (
              <>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hide controls</span>
              </>
            ) : (
              <>
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Show controls</span>
              </>
            )}
          </button>

          {dockOpen && (
            <div className="w-full rounded-[16px] border border-[#C98E1F]/35 bg-[#14100B]/95 p-4 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.9)] sm:p-5">
              {/* Angle buttons + Spin + Replay + Booking */}
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto">
                  {VIEW_LABELS.map(({ key, label }) => {
                    const active = activeView === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleCameraView(key)}
                        className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors ${
                          active
                            ? 'border-[#C98E1F] bg-[#C98E1F] font-semibold text-[#120F09]'
                            : 'border-[#F6F2EA]/18 bg-[#1E1811] text-[#F6F2EA]/85 hover:border-[#C98E1F]/65'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 md:justify-end">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        clearIdleTimer();
                        setAutoSpin((prev) => {
                          const next = !prev;
                          userPausedRef.current = !next;
                          return next;
                        });
                      }}
                      aria-label={autoSpin ? 'Pause 360° spin' : 'Start 360° spin'}
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#F6F2EA]/20 bg-[#1E1811] px-3 text-[12px] font-medium text-[#F6F2EA] hover:border-[#C98E1F]"
                    >
                      {autoSpin ? (
                        <>
                          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Spin</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReplayScan}
                      aria-label="Replay scan animation"
                      className="inline-flex h-9 cursor-pointer items-center justify-center rounded-full border border-[#F6F2EA]/20 bg-[#1E1811] px-3 text-[12px] font-medium text-[#F6F2EA] hover:border-[#C98E1F]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[#C98E1F]/45 bg-[#1B1711] px-3 text-[12px] font-semibold text-[#F6F2EA] whitespace-nowrap hover:border-[#DFA330]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#DFA330]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={onBookActiveStyle}
                      className="inline-flex h-9 cursor-pointer items-center justify-center rounded-[8px] bg-[#C98E1F] px-4 text-[12px] font-semibold text-[#120F09] whitespace-nowrap hover:bg-[#DFA330]"
                    >
                      Book Cut
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
