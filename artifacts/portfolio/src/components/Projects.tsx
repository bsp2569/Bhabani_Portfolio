import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { projects } from "@/data/projects";
import { ChevronLeft, ChevronRight, Github, ExternalLink, BookOpen, ArrowRight } from "lucide-react";

const AUTO_INTERVAL = 4000;

function getCardStyle(offset: number): React.CSSProperties {
  const abs = Math.abs(offset);

  if (abs === 0) {
    return {
      transform: "translateX(0px) translateZ(260px) rotateY(0deg) scale(1)",
      opacity: 1,
      zIndex: 10,
      filter: "brightness(1)",
    };
  }
  if (abs === 1) {
    const dir = offset > 0 ? 1 : -1;
    return {
      transform: `translateX(${dir * 290}px) translateZ(60px) rotateY(${dir * -38}deg) scale(0.82)`,
      opacity: 0.72,
      zIndex: 6,
      filter: "brightness(0.7)",
    };
  }
  if (abs === 2) {
    const dir = offset > 0 ? 1 : -1;
    return {
      transform: `translateX(${dir * 490}px) translateZ(-180px) rotateY(${dir * -58}deg) scale(0.62)`,
      opacity: 0.32,
      zIndex: 3,
      filter: "brightness(0.45)",
    };
  }
  return {
    transform: `translateX(${offset > 0 ? 600 : -600}px) translateZ(-300px) scale(0.45)`,
    opacity: 0,
    zIndex: 1,
    filter: "brightness(0.2)",
    pointerEvents: "none",
  };
}

function getOffset(i: number, active: number, total: number) {
  let offset = i - active;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export default function Projects() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = projects.length;

  const next = useCallback(() => setActive(i => (i + 1) % total), [total]);
  const prev = useCallback(() => setActive(i => (i - 1 + total) % total), [total]);

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(next, AUTO_INTERVAL);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [next, paused]);

  const project = projects[active];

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

        {/* 3D Carousel */}
        <div
          className="relative flex items-center justify-center"
          style={{ height: 420 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* perspective wrapper */}
          <div
            style={{
              perspective: "1200px",
              perspectiveOrigin: "50% 50%",
              width: "100%",
              height: "100%",
              position: "relative",
            }}
          >
            <div
              style={{
                transformStyle: "preserve-3d",
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {projects.map((p, i) => {
                const offset = getOffset(i, active, total);
                const style = getCardStyle(offset);
                const isActive = offset === 0;

                return (
                  <div
                    key={p.id}
                    onClick={() => { if (!isActive) setActive(i); }}
                    style={{
                      position: "absolute",
                      width: 300,
                      transition: "transform 0.7s cubic-bezier(0.4,0,0.2,1), opacity 0.7s ease, filter 0.7s ease",
                      backfaceVisibility: "hidden",
                      cursor: isActive ? "default" : "pointer",
                      ...style,
                    }}
                  >
                    {/* Card */}
                    <div
                      className={`rounded-xl border overflow-hidden flex flex-col bg-card transition-colors duration-300 ${
                        isActive ? "border-primary/50" : "border-white/5"
                      }`}
                      style={{ height: 340 }}
                    >
                      {/* Top bar sparkline */}
                      <div className="flex items-end gap-[2px] px-5 pt-5 pb-0 h-10 opacity-60">
                        {[...Array(14)].map((_, j) => (
                          <div
                            key={j}
                            className="flex-1 rounded-t-sm bg-primary/50"
                            style={{ height: `${25 + (j * 13 + i * 7) % 75}%` }}
                          />
                        ))}
                      </div>

                      <div className="p-5 flex flex-col flex-grow">
                        <h3 className={`font-bold text-base leading-snug mb-2 transition-colors ${isActive ? "text-primary" : "text-white"}`}>
                          {p.title}
                        </h3>
                        <p className="text-white/55 text-xs leading-relaxed mb-3 line-clamp-2">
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
                              <a href={p.github} target="_blank" rel="noopener noreferrer"
                                className="text-white/40 hover:text-white transition-colors" onClick={e => e.stopPropagation()}>
                                <Github className="w-4 h-4" />
                              </a>
                            )}
                            {p.liveDemo && p.liveDemo !== "#" && (
                              <a href={p.liveDemo} target="_blank" rel="noopener noreferrer"
                                className="text-white/40 hover:text-white transition-colors" onClick={e => e.stopPropagation()}>
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                            {(p as any).nextleap && (
                              <a href={(p as any).nextleap} target="_blank" rel="noopener noreferrer"
                                className="text-white/40 hover:text-cyan-400 transition-colors" onClick={e => e.stopPropagation()}>
                                <BookOpen className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                          <Link
                            href={`/project/${p.id}`}
                            className="flex items-center gap-1 text-[11px] font-medium text-primary hover:text-primary/70 transition-colors"
                            onClick={e => e.stopPropagation()}
                          >
                            Case Study <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Arrows */}
          <button
            onClick={prev}
            className="absolute left-0 z-20 w-10 h-10 rounded-full bg-card border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-primary/50 transition-all shadow-lg"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 z-20 w-10 h-10 rounded-full bg-card border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-primary/50 transition-all shadow-lg"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Active project title + dots below */}
        <div className="mt-6 text-center">
          <p className="text-white/40 text-xs font-mono mb-4 tracking-widest uppercase">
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
                aria-label={`Go to project ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
