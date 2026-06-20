import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { projects } from "@/data/projects";
import { ChevronLeft, ChevronRight, Github, ExternalLink, BookOpen, ArrowRight } from "lucide-react";

const AUTO_INTERVAL = 4500;
const CARD_W = 300;
const CARD_H = 340;

// Positions each card on a 3D horizontal circular arc
function getTransform(offset: number): {
  transform: string;
  opacity: number;
  zIndex: number;
  pointerEvents: "auto" | "none";
} {
  const sign = offset === 0 ? 0 : offset > 0 ? 1 : -1;
  const abs = Math.abs(offset);

  if (abs === 0) {
    return {
      transform: "translateX(0px) translateZ(380px) rotateY(0deg) scale(1)",
      opacity: 1,
      zIndex: 20,
      pointerEvents: "auto",
    };
  }
  if (abs === 1) {
    return {
      transform: `translateX(${sign * 320}px) translateZ(100px) rotateY(${-sign * 50}deg) scale(0.82)`,
      opacity: 0.78,
      zIndex: 15,
      pointerEvents: "auto",
    };
  }
  if (abs === 2) {
    return {
      transform: `translateX(${sign * 560}px) translateZ(-220px) rotateY(${-sign * 75}deg) scale(0.6)`,
      opacity: 0.28,
      zIndex: 8,
      pointerEvents: "none",
    };
  }
  // hidden
  return {
    transform: `translateX(${sign * 700}px) translateZ(-400px) rotateY(${-sign * 90}deg) scale(0.4)`,
    opacity: 0,
    zIndex: 1,
    pointerEvents: "none",
  };
}

function circularOffset(i: number, active: number, total: number) {
  let d = i - active;
  if (d > total / 2) d -= total;
  if (d < -total / 2) d += total;
  return d;
}

export default function Projects() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const wheelLock = useRef(false);
  const total = projects.length;

  const next = useCallback(() => setActive(i => (i + 1) % total), [total]);
  const prev = useCallback(() => setActive(i => (i - 1 + total) % total), [total]);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    // Use horizontal delta primarily (two-finger left/right swipe),
    // fall back to vertical delta when there's no horizontal movement.
    const delta = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 15) return; // ignore tiny jitter
    if (wheelLock.current) return;
    wheelLock.current = true;
    if (delta > 0) next(); else prev();
    // Unlock after transition completes (~800 ms)
    setTimeout(() => { wheelLock.current = false; }, 800);
  }, [next, prev]);

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(next, AUTO_INTERVAL);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [next, paused]);

  return (
    <section id="projects" className="py-24 bg-card/30 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold font-mono text-white mb-2">
            <span className="text-primary">04.</span> Analytics Implementations
          </h2>
          <div className="w-full h-[1px] bg-white/10 mt-4 relative">
            <div className="absolute left-0 top-0 h-full w-24 bg-primary" />
          </div>
        </motion.div>

        {/* 3D stage */}
        <div
          className="relative"
          style={{ height: CARD_H + 80 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onWheel={handleWheel}
        >
          {/* Perspective container */}
          <div
            style={{
              perspective: "900px",
              perspectiveOrigin: "50% 50%",
              position: "absolute",
              inset: 0,
            }}
          >
            {/* 3D world */}
            <div
              style={{
                transformStyle: "preserve-3d",
                position: "absolute",
                inset: 0,
              }}
            >
              {projects.map((p, i) => {
                const offset = circularOffset(i, active, total);
                const { transform, opacity, zIndex, pointerEvents } = getTransform(offset);
                const isActive = offset === 0;

                return (
                  <div
                    key={p.id}
                    onClick={() => { if (!isActive && Math.abs(offset) === 1) setActive(i); }}
                    style={{
                      position: "absolute",
                      width: CARD_W,
                      height: CARD_H,
                      left: `calc(50% - ${CARD_W / 2}px)`,
                      top: "50%",
                      marginTop: -(CARD_H / 2),
                      transform,
                      opacity,
                      zIndex,
                      pointerEvents,
                      transition: "transform 0.75s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.75s ease",
                      backfaceVisibility: "hidden",
                      cursor: isActive ? "default" : Math.abs(offset) === 1 ? "pointer" : "default",
                    }}
                  >
                    <div
                      className={`w-full h-full rounded-xl border flex flex-col bg-card ${
                        isActive
                          ? "border-primary/60 shadow-[0_0_40px_rgba(0,245,255,0.15)]"
                          : "border-white/8"
                      }`}
                    >
                      {/* sparkline */}
                      <div className="flex items-end gap-[2px] px-5 pt-5 h-10 shrink-0" style={{ opacity: isActive ? 0.7 : 0.3 }}>
                        {[...Array(14)].map((_, j) => (
                          <div
                            key={j}
                            className="flex-1 rounded-t-sm bg-primary/60"
                            style={{ height: `${20 + (j * 11 + i * 9) % 80}%` }}
                          />
                        ))}
                      </div>

                      <div className="p-5 flex flex-col flex-grow overflow-hidden">
                        <h3
                          className="font-bold text-sm leading-snug mb-2 line-clamp-2"
                          style={{ color: isActive ? "hsl(var(--primary))" : "rgba(255,255,255,0.9)" }}
                        >
                          {p.title}
                        </h3>
                        <p className="text-white/50 text-xs leading-relaxed mb-3 line-clamp-2">
                          {p.description}
                        </p>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {p.techStack.slice(0, 3).map((t: string) => (
                            <span key={t} className="text-[10px] font-mono text-primary/80 bg-primary/10 px-2 py-0.5 rounded">
                              {t}
                            </span>
                          ))}
                          {p.techStack.length > 3 && (
                            <span className="text-[10px] font-mono text-white/30 px-1">+{p.techStack.length - 3}</span>
                          )}
                        </div>
                        <div className="flex items-center justify-between mt-auto border-t border-white/5 pt-3">
                          <div className="flex gap-3">
                            {p.github && p.github !== "#" && (
                              <a
                                href={p.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white/40 hover:text-white transition-colors"
                                onClick={e => e.stopPropagation()}
                              >
                                <Github className="w-4 h-4" />
                              </a>
                            )}
                            {p.liveDemo && p.liveDemo !== "#" && (
                              <a
                                href={p.liveDemo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white/40 hover:text-white transition-colors"
                                onClick={e => e.stopPropagation()}
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                            {(p as any).nextleap && (
                              <a
                                href={(p as any).nextleap}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white/40 hover:text-cyan-400 transition-colors"
                                onClick={e => e.stopPropagation()}
                              >
                                <BookOpen className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                          {isActive && (
                            <Link
                              href={`/project/${p.id}`}
                              className="flex items-center gap-1 text-[11px] font-medium text-primary hover:text-primary/70 transition-colors"
                              onClick={e => e.stopPropagation()}
                            >
                              Case Study <ArrowRight className="w-3 h-3" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Arrow buttons — outside the 3D world so they don't get z-index crushed */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-card border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-primary/50 transition-all shadow-lg"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-card border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-primary/50 transition-all shadow-lg"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Counter + dots */}
        <div className="mt-8 text-center">
          <p className="text-white/30 text-xs font-mono mb-3 tracking-widest uppercase">
            {active + 1} / {total}
          </p>
          <div className="flex justify-center gap-2">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === active
                    ? "w-6 h-2 bg-primary"
                    : "w-2 h-2 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Project ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
