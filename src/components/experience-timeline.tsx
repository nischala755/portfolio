"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useState } from "react";
import { experiences } from "@/lib/content";

export function ExperienceTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = experiences[activeIndex];

  return <div className="mt-12 grid gap-8 lg:grid-cols-[.78fr_1.22fr]">
    <div className="border-t border-line">
      {experiences.map((experience, index) => <button
        type="button"
        key={`${experience.organisation}-${experience.role}`}
        onClick={() => setActiveIndex(index)}
        aria-pressed={activeIndex === index}
        className={`group flex w-full items-center justify-between gap-4 border-b border-line px-3 py-5 text-left transition-colors hover:bg-[#e7e9df] ${activeIndex === index ? "bg-[#e7e9df]" : ""}`}
      >
        <span><span className="block text-xs uppercase tracking-[.12em] text-accent">{experience.dates}</span><span className="mt-2 block text-lg font-medium tracking-tight">{experience.organisation}</span><span className="mt-1 block text-sm text-muted">{experience.role}</span></span>
        <ArrowUpRight size={18} className={`shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${activeIndex === index ? "text-accent" : "text-muted"}`} />
      </button>)}
    </div>
    <div className="lg:sticky lg:top-24 lg:self-start">
      <AnimatePresence mode="wait">
        <motion.article key={`${active.organisation}-${active.role}`} initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: .3 }} className="rounded-[1.75rem] border border-line bg-panel p-7 sm:p-10">
          <p className="editorial-label">{String(activeIndex + 1).padStart(2, "0")} / {String(experiences.length).padStart(2, "0")} · {active.dates}</p>
          <h2 className="mt-7 text-4xl font-medium leading-tight tracking-[-.055em] sm:text-5xl">{active.organisation}</h2>
          <p className="mt-4 font-serif text-2xl italic text-accent">{active.role}</p>
          {active.location && <p className="mt-5 flex items-center gap-2 text-sm text-muted"><MapPin size={15} /> {active.location}</p>}
          <div className="mt-10 space-y-5 border-t border-line pt-7">{active.highlights.map((highlight) => <p key={highlight} className="max-w-xl text-base leading-7 text-muted">{highlight}</p>)}</div>
          <p className="mt-10 text-xs text-muted">Source: {active.source}</p>
        </motion.article>
      </AnimatePresence>
    </div>
  </div>;
}
