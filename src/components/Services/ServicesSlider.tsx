import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Simple, fast slider.
 *  - Swipe / drag with the finger or mouse, arrows, dots, ←/→ keys
 *  - One CSS transform on one element. No scroll hijacking, no libraries, no autoplay.
 *  - 3 cards on desktop, 2 on tablet, 1 + a peek of the next card on phones.
 */

const GAP = 22; // px, must match --svc-gap in the CSS below

function getPerView(): number {
  if (typeof window === "undefined") return 3;
  const w = window.innerWidth;
  if (w >= 1024) return 3;
  if (w >= 640) return 2;
  return 1.14; // phones: show a sliver of the next card so it's obvious it slides
}

export default function ServicesSlider({ children, label }: { children: ReactNode[]; label: string }) {
  const count = children.length;
  const [perView, setPerView] = useState(getPerView);
  const [index, setIndex] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startY: 0, dx: 0, t0: 0, id: -1 });
  const suppressClick = useRef(false);

  /* responsive cards-per-view */
  useEffect(() => {
    const onResize = () => setPerView(getPerView());
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const maxIndex = Math.max(0, Math.ceil(count - perView));
  const safeIndex = Math.min(index, maxIndex);
  // On the last step, align the last card flush with the right edge
  const pos = Math.min(safeIndex, Math.max(0, count - perView));

  const goTo = useCallback(
    (i: number) => setIndex(Math.max(0, Math.min(i, maxIndex))),
    [maxIndex]
  );

  /* ── pointer drag (swipe) ── */
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const d = drag.current;
    d.active = true; d.moved = false;
    d.startX = e.clientX; d.startY = e.clientY; d.dx = 0; d.t0 = performance.now(); d.id = e.pointerId;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;

    if (!d.moved) {
      if (Math.abs(dx) < 8) return;
      // Mostly vertical gesture → let the page scroll instead
      if (Math.abs(dy) > Math.abs(dx)) { d.active = false; return; }
      d.moved = true;
      viewportRef.current?.setPointerCapture(d.id);
      if (trackRef.current) trackRef.current.style.transition = "none";
    }
    // Soft resistance at the first / last slide
    const atStart = safeIndex === 0 && dx > 0;
    const atEnd = safeIndex === maxIndex && dx < 0;
    d.dx = atStart || atEnd ? dx * 0.3 : dx;
    trackRef.current?.style.setProperty("--svc-drag", `${d.dx}px`);
  };

  const endDrag = () => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    const track = trackRef.current;
    if (!d.moved || !track) return;

    suppressClick.current = true;
    setTimeout(() => { suppressClick.current = false; }, 0);

    const first = track.firstElementChild as HTMLElement | null;
    const step = (first?.offsetWidth ?? 300) + GAP;
    const elapsed = Math.max(1, performance.now() - d.t0);
    const velocity = Math.abs(d.dx) / elapsed; // px per ms
    let delta = Math.round(-d.dx / step);
    if (delta === 0 && (Math.abs(d.dx) > 40 || velocity > 0.5)) delta = d.dx < 0 ? 1 : -1;

    track.style.transition = "";
    track.style.setProperty("--svc-drag", "0px");
    goTo(safeIndex + delta);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(safeIndex + 1); }
    if (e.key === "ArrowLeft")  { e.preventDefault(); goTo(safeIndex - 1); }
  };

  const isVisible = (i: number) => i >= pos - 0.5 && i <= pos + perView - 0.5;
  const dots = Array.from({ length: maxIndex + 1 }, (_, i) => i);

  return (
    <div
      className="svc-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div
        ref={viewportRef}
        className="svc-viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => { if (suppressClick.current) { e.preventDefault(); e.stopPropagation(); } }}
      >
        <div
          ref={trackRef}
          className="svc-track"
          style={{ ["--svc-pv" as string]: perView, ["--svc-pos" as string]: pos }}
        >
          {children.map((child, i) => (
            <div
              key={i}
              className="svc-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!isVisible(i)}
              inert={!isVisible(i)}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      <div className="svc-controls">
        <button className="svc-arrow" onClick={() => goTo(safeIndex - 1)} disabled={safeIndex === 0} aria-label="Previous services">
          <ChevronLeft size={20} />
        </button>

        <div className="svc-dots" role="group" aria-label="Choose slide">
          {dots.map((i) => (
            <button
              key={i}
              className={`svc-dot${i === safeIndex ? " is-active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Go to position ${i + 1}`}
              aria-current={i === safeIndex}
            />
          ))}
        </div>

        <button className="svc-arrow" onClick={() => goTo(safeIndex + 1)} disabled={safeIndex === maxIndex} aria-label="Next services">
          <ChevronRight size={20} />
        </button>
      </div>

      <style>{`
        .svc-slider { --svc-gap: ${GAP}px; outline: none; }
        .svc-slider:focus-visible .svc-viewport { outline: 2px solid rgba(231,84,128,.6); outline-offset: 6px; border-radius: 28px; }

        .svc-viewport {
          overflow: hidden;
          touch-action: pan-y;            /* vertical page scroll stays native */
          cursor: grab;
          -webkit-user-select: none; user-select: none;
          padding: 4px 0;
        }
        .svc-viewport:active { cursor: grabbing; }

        .svc-track {
          --svc-slide-w: calc((100% - (var(--svc-pv) - 1) * var(--svc-gap)) / var(--svc-pv));
          display: flex;
          gap: var(--svc-gap);
          transform: translate3d(calc(var(--svc-pos) * -1 * (var(--svc-slide-w) + var(--svc-gap)) + var(--svc-drag, 0px)), 0, 0);
          transition: transform .55s cubic-bezier(.22,1,.36,1);
          will-change: transform;
        }
        .svc-slide { flex: 0 0 var(--svc-slide-w); min-width: 0; }

        .svc-controls {
          display: flex; align-items: center; justify-content: center;
          gap: clamp(14px, 3vw, 28px);
          margin-top: 28px;
        }
        .svc-arrow {
          width: 48px; height: 48px; border-radius: 50%;
          display: grid; place-items: center; flex-shrink: 0;
          color: #FDF6F0;
          background: rgba(212,175,185,.06);
          border: 1px solid rgba(212,175,185,.28);
          transition: background .25s, border-color .25s, color .25s, opacity .25s;
          cursor: pointer;
        }
        @media (hover: hover) {
          .svc-arrow:not(:disabled):hover { background: rgba(231,84,128,.18); border-color: rgba(231,84,128,.6); color: #fff; }
        }
        .svc-arrow:disabled { opacity: .3; cursor: default; }
        .svc-arrow:focus-visible, .svc-dot:focus-visible { outline: 2px solid #E75480; outline-offset: 3px; }

        .svc-dots { display: flex; align-items: center; gap: 2px; }
        .svc-dot {
          /* big tap target, small visible dot */
          position: relative; width: 20px; height: 28px; background: none; border: 0; padding: 0; cursor: pointer;
        }
        .svc-dot::after {
          content: ""; position: absolute; left: 50%; top: 50%;
          width: 6px; height: 6px; border-radius: 99px;
          transform: translate(-50%, -50%);
          background: rgba(212,175,185,.32);
          transition: width .35s cubic-bezier(.22,1,.36,1), background .35s;
        }
        .svc-dot.is-active::after { width: 20px; background: linear-gradient(90deg, #E75480, #D4AF37); }

        @media (max-width: 640px) {
          .svc-dot { width: 14px; }
          .svc-dot.is-active::after { width: 16px; }
          .svc-arrow { width: 44px; height: 44px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .svc-track { transition: none; }
        }
      `}</style>
    </div>
  );
}
