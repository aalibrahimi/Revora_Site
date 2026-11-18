"use client";

/**
 * The player around the recorded walkthrough: a browser frame with the
 * miniature app scaled to fit, a pointer, subtitles, a scrubber with chapter
 * marks, and the chapter list. Plays when scrolled into view.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dictionary } from "@/i18n";
import { Screen } from "./Screen";
import { DURATION, FRAME_H, FRAME_W, T, clicks, clock, cursorAt, pageAt } from "./timeline";

/**
 * @param props.t         Walkthrough copy: captions, chapters, control labels.
 * @param props.compact   Hide the chapter list (used in the home hero).
 * @param props.autoplay  Start when at least half of the frame is visible.
 */
export function AppDemo({ t: copy, compact = false, autoplay = true }: { t: Dictionary["demo"]; compact?: boolean; autoplay?: boolean }) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [scale, setScale] = useState(0.5);
  const wrapRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef(0);
  const lastRef = useRef<number | null>(null);
  const endedRef = useRef(false);

  // Fit the 1200px frame to the container.
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / FRAME_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The clock.
  useEffect(() => {
    if (!playing) {
      lastRef.current = null;
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (lastRef.current !== null) {
        const dt = Math.min(0.05, (now - lastRef.current) / 1000);
        timeRef.current = Math.min(DURATION, timeRef.current + dt);
        setTime(timeRef.current);
        if (timeRef.current >= DURATION) {
          endedRef.current = true;
          setPlaying(false);
          return;
        }
      }
      lastRef.current = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // Play when in view, pause when not.
  useEffect(() => {
    if (!autoplay) return;
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !endedRef.current) setPlaying(true);
        else if (!entry.isIntersecting) setPlaying(false);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [autoplay]);

  const seek = useCallback((to: number) => {
    const v = Math.max(0, Math.min(DURATION, to));
    timeRef.current = v;
    endedRef.current = v >= DURATION;
    setTime(v);
  }, []);

  const toggle = () => {
    if (time >= DURATION) {
      seek(0);
      setPlaying(true);
      return;
    }
    setPlaying((p) => !p);
  };

  const barRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const onBar = (e: React.PointerEvent) => {
    const el = barRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const rtl = getComputedStyle(el).direction === "rtl";
    let p = (e.clientX - r.left) / r.width;
    if (rtl) p = 1 - p;
    seek(p * DURATION);
  };

  const ended = time >= DURATION;
  const caption = copy.captions.find((c) => time >= c.from && time < c.to) ?? (ended ? copy.captions[copy.captions.length - 1] : undefined);
  const chapterIndex = copy.chapters.reduce((acc, c, i) => (time >= c.at ? i : acc), 0);
  const cur = cursorAt(time);
  const recentClick = clicks.find((c) => time >= c && time < c + 0.45);
  const page = pageAt(time);
  const url = { dashboard: "/dashboard", inquiries: time >= T.rowSelected ? "/inquiries?id=inq_8f3a" : "/inquiries", calendar: "/calendar?week=2026-11-30" }[page];

  return (
    <div className="w-full">
      {/* Frame */}
      <div className="lit overflow-hidden rounded-xl" style={{ boxShadow: "var(--shadow)" }}>
        <div dir="ltr" className="flex h-9 items-center gap-3 border-b border-line bg-canvas-deep px-3.5">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="mx-auto flex h-6 w-[46%] items-center justify-center gap-2 rounded-md bg-paper text-[11px] text-muted">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
            <span className="tabular">app.revora.com{url}</span>
          </div>
          <div className="hidden items-center gap-1.5 text-[10px] text-muted sm:flex" aria-hidden>
            <span className="h-1.5 w-1.5 rounded-full bg-bad" />
            <span className="tabular">{copy.title} · {clock(time)}</span>
          </div>
        </div>

        <div ref={wrapRef} className="relative w-full overflow-hidden" style={{ height: FRAME_H * scale }}>
          <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${scale})`, width: FRAME_W, height: FRAME_H }}>
            <Screen t={time} />
            {/* pointer */}
            <div className="pointer-events-none absolute left-0 top-0" style={{ transform: `translate(${cur.x}px, ${cur.y}px)` }}>
              <AnimatePresence>
                {recentClick !== undefined && (
                  <motion.span key={recentClick} className="absolute -left-3 -top-3 h-6 w-6 rounded-full border-2 border-gold" initial={{ scale: 0.2, opacity: 0.9 }} animate={{ scale: 1.6, opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} />
                )}
              </AnimatePresence>
              <svg width="18" height="22" viewBox="0 0 18 22" className="drop-shadow-[0_1px_2px_rgba(0,0,0,.45)]" aria-hidden>
                <path d="M2 2l5.3 15.4 2.4-5.9 6.2-1.4L2 2z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
              </svg>
            </div>
            {/* end card */}
            <AnimatePresence>
              {time >= T.endCard && (
                <motion.div className="absolute inset-0 grid place-items-center bg-canvas/85 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                  <div className="text-center" dir="auto">
                    <div className="display text-[44px] text-ink" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>
                      Your inbox, handled.
                    </div>
                    <button type="button" onClick={toggle} className="mt-6 inline-flex items-center gap-2 rounded-md bg-royal px-5 py-2.5 text-[14px] font-medium text-on-royal">
                      <ReplayIcon /> {copy.replay}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* subtitles */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center px-4">
            <AnimatePresence mode="wait">
              {caption && time < T.endCard && (
                <motion.div key={caption.from} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25 }} className="max-w-[80%] rounded-md bg-[#0e1b38]/85 px-3.5 py-1.5 text-center text-[13px] leading-snug text-[#f1ebdd] backdrop-blur-sm" style={{ fontSize: Math.max(11, 13 * Math.min(1, scale * 1.4)) }}>
                  {caption.text}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* controls */}
        <div className="flex items-center gap-3 border-t border-line bg-canvas-deep px-3 py-2.5">
          <button type="button" onClick={toggle} aria-label={ended ? copy.replay : playing ? copy.pause : copy.play} className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-royal text-on-royal">
            {ended ? <ReplayIcon /> : playing ? <PauseIcon /> : <PlayIcon />}
          </button>
          <div
            ref={barRef}
            role="slider"
            aria-label={copy.cursorHint}
            aria-valuemin={0}
            aria-valuemax={DURATION}
            aria-valuenow={Math.round(time)}
            tabIndex={0}
            onPointerDown={(e) => {
              dragging.current = true;
              (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
              onBar(e);
            }}
            onPointerMove={(e) => dragging.current && onBar(e)}
            onPointerUp={() => (dragging.current = false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") seek(time + 2);
              if (e.key === "ArrowLeft") seek(time - 2);
              if (e.key === " ") {
                e.preventDefault();
                toggle();
              }
            }}
            className="relative h-6 flex-1 cursor-pointer touch-none"
          >
            <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-line-strong">
              <div className="h-full rounded-full bg-gold" style={{ width: `${(time / DURATION) * 100}%` }} />
            </div>
            {copy.chapters.map((c) => (
              <span key={c.at} className="absolute top-1/2 h-2 w-px -translate-y-1/2 bg-faint" style={{ insetInlineStart: `${(c.at / DURATION) * 100}%` }} aria-hidden />
            ))}
            <span className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-paper bg-gold shadow" style={{ insetInlineStart: `calc(${(time / DURATION) * 100}% - 6px)` }} aria-hidden />
          </div>
          <span className="tabular shrink-0 text-[11px] text-muted" dir="ltr">
            {clock(time)} / {clock(DURATION)}
          </span>
        </div>
      </div>

      {/* chapters */}
      {!compact && (
        <ol className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {copy.chapters.map((c, i) => {
            const active = i === chapterIndex;
            return (
              <li key={c.at}>
                <button
                  type="button"
                  onClick={() => {
                    seek(c.at);
                    setPlaying(true);
                  }}
                  className={`group w-full rounded-lg border p-4 text-start transition-colors ${active ? "border-gold bg-gold-faint/60" : "border-line hover:border-line-strong"}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="eyebrow">{copy.chapter} {i + 1}</span>
                    <span className="tabular text-[11px] text-muted" dir="ltr">{clock(c.at)}</span>
                  </div>
                  <div className="mt-1.5 text-[15px] font-medium text-ink">{c.title}</div>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{c.body}</p>
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M7 4.5v15l12-7.5z" /></svg>
  );
}
function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><rect x="6" y="4.5" width="4" height="15" rx="1" /><rect x="14" y="4.5" width="4" height="15" rx="1" /></svg>
  );
}
function ReplayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>
  );
}
