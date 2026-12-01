"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import ProjectCard from "@/components/features/ProjectCard";
import type { Project } from "@/lib/projectsData";

const DRAG_START_PX = 5;
const FLICK_PX = 60;
const FLICK_VELOCITY = 0.11;

export default function ProjectCarousel({ projects }: { projects: Project[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const dragRef = useRef<{ x: number; left: number; start: number; time: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [free, setFree] = useState(false);

  const nearest = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let gap = Infinity;
    slideRefs.current.forEach((slide, i) => {
      if (!slide) return;
      const d = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - mid);
      if (d < gap) {
        gap = d;
        best = i;
      }
    });
    return best;
  }, []);

  const go = useCallback((index: number, focus = false) => {
    const track = trackRef.current;
    const i = Math.max(0, Math.min(projects.length - 1, index));
    const slide = slideRefs.current[i];
    if (!track || !slide) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
    if (focus) slide.querySelector("a")?.focus({ preventScroll: true });
  }, [projects.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    let settle = 0;

    const mark = () => {
      const i = nearest();
      if (i !== activeRef.current) {
        activeRef.current = i;
        setActive(i);
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(mark);
    };

    const onPointerMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > DRAG_START_PX) {
        drag.moved = true;
        window.clearTimeout(settle);
        setDragging(true);
        setFree(true);
      }
      if (drag.moved) track.scrollLeft = drag.left - dx;
    };
    const onPointerUp = (e: PointerEvent) => {
      const drag = dragRef.current;
      dragRef.current = null;
      if (!drag || !drag.moved) return;
      suppressClick.current = true;
      setDragging(false);
      const dx = e.clientX - drag.x;
      const velocity = Math.abs(dx) / Math.max(1, performance.now() - drag.time);
      let target = nearest();
      if (target === drag.start && (Math.abs(dx) > FLICK_PX || velocity > FLICK_VELOCITY)) {
        target = drag.start + (dx < 0 ? 1 : -1);
      }
      go(target);
      settle = window.setTimeout(() => setFree(false), 700);
    };
    const onScrollEnd = () => {
      if (!dragRef.current) {
        window.clearTimeout(settle);
        setFree(false);
      }
    };

    mark();
    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("resize", mark);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("resize", mark);
    };
  }, [go, nearest]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    suppressClick.current = false;
    dragRef.current = { x: e.clientX, left: trackRef.current?.scrollLeft ?? 0, start: activeRef.current, time: performance.now(), moved: false };
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    go(activeRef.current + (e.key === "ArrowRight" ? 1 : -1), true);
  };

  const onCardClick = (i: number) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    const suppress = suppressClick.current && e.detail > 0;
    suppressClick.current = false;
    if (suppress) {
      e.preventDefault();
      return;
    }
    if (i !== activeRef.current && e.detail > 0) {
      e.preventDefault();
      go(i);
    }
  };

  const onCardFocus = (i: number) => () => {
    if (i !== activeRef.current) go(i);
  };

  const single = projects.length < 2;

  return (
    <div
      data-reveal
      className="reveal-up [--cw:78vw] sm:[--cw:min(720px,82vw)]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Projects"
    >
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onKeyDown={onKeyDown}
        onDragStart={(e) => e.preventDefault()}
        data-dragging={dragging}
        data-free={free}
        className="relative flex gap-3.5 overflow-x-auto overscroll-x-contain px-[calc(50%-var(--cw)/2)] pb-3 pt-2 [scrollbar-width:none] snap-x snap-mandatory sm:gap-6 data-[free=true]:snap-none data-[dragging=true]:cursor-grabbing data-[dragging=true]:select-none [&::-webkit-scrollbar]:hidden [@media(hover:hover)_and_(pointer:fine)]:cursor-grab"
      >
        {projects.map((project, i) => (
          <div
            key={project.id}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${projects.length}`}
            data-active={i === active}
            className="w-[var(--cw)] min-w-0 shrink-0 snap-center opacity-[0.55] sm:scale-[0.92] transition-[transform,opacity] duration-300 ease-out-strong sm:data-[active=true]:scale-100 data-[active=true]:opacity-100 motion-reduce:sm:scale-100 motion-reduce:transition-opacity"
          >
            <ProjectCard project={project} onClick={onCardClick(i)} onFocus={onCardFocus(i)} />
          </div>
        ))}
      </div>

      {!single && (
        <div className="mt-7 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => go(active - 1)}
            disabled={active === 0}
            aria-label="Previous project"
            className="grid h-12 w-12 place-items-center rounded-full border border-rule/30 text-lg transition-[transform,opacity] duration-150 ease-out-strong active:scale-95 disabled:cursor-default disabled:opacity-30"
          >
            ←
          </button>
          <output aria-live="polite" className="min-w-[4ch] text-center text-[15px] tabular-nums">
            {active + 1} / {projects.length}
          </output>
          <button
            type="button"
            onClick={() => go(active + 1)}
            disabled={active === projects.length - 1}
            aria-label="Next project"
            className="grid h-12 w-12 place-items-center rounded-full border border-rule/30 text-lg transition-[transform,opacity] duration-150 ease-out-strong active:scale-95 disabled:cursor-default disabled:opacity-30"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
