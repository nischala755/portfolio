"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const chapters = [
  { number: "01", label: "Build", title: "Make the idea work.", text: "I start by building: a service, a model, or a small system that makes the question concrete.", detail: "Distributed inference, backend infrastructure, and applied AI products.", href: "/projects", action: "Explore the work" },
  { number: "02", label: "Test", title: "Find the limits.", text: "A promising demo is a beginning. I care about what happens with real constraints, measurements, and failure cases.", detail: "From model evaluation at CAIR, DRDO to engineering work at Infrrd.", href: "/experience", action: "See the experience" },
  { number: "03", label: "Explain", title: "Leave a clear record.", text: "Good engineering should be understandable to the next person who reads it. Research and writing help me sharpen that habit.", detail: "Publications across optimization, graph networks, and intelligent systems.", href: "/research", action: "Read the research" },
  { number: "04", label: "Share", title: "Bring others in.", text: "Work gets better through conversation. I enjoy organizing technical communities and learning alongside people who ask different questions.", detail: "IEEE CIS, TechIT, and volunteer work beyond the classroom.", href: "/achievements", action: "Meet the community" },
] as const;

export function AboutJourney() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const chapter = chapters[active];
  const next = () => setActive((current) => (current + 1) % chapters.length);
  const previous = () => setActive((current) => (current - 1 + chapters.length) % chapters.length);

  return <section className="mt-20 border-y border-line py-12 sm:py-16" aria-labelledby="about-journey-title">
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div><p className="editorial-label">How I work</p><h2 id="about-journey-title" className="mt-3 text-4xl font-medium tracking-[-.055em] sm:text-5xl">Follow the thread.</h2></div>
      <p className="max-w-xs text-sm leading-6 text-muted">Four connected habits behind the projects, research, and communities on this site.</p>
    </div>
    <div className="mt-9 grid gap-6 lg:grid-cols-[.36fr_.64fr] lg:gap-12">
      <div className="grid grid-cols-2 gap-2 self-start sm:grid-cols-4 lg:grid-cols-1" role="tablist" aria-label="Explore how I work">
        {chapters.map((item, index) => <button key={item.number} type="button" role="tab" id={`chapter-tab-${index}`} aria-selected={index === active} aria-controls="chapter-panel" onClick={() => setActive(index)} className={`group flex items-center justify-between gap-3 border-b px-3 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${index === active ? "border-ink bg-[#e7e9df] text-ink" : "border-line text-muted hover:border-accent hover:text-ink"}`}><span className="flex items-baseline gap-3"><span className="font-mono text-xs text-accent">{item.number}</span><span className="text-lg font-medium">{item.label}</span></span><ArrowUpRight size={16} className={`transition-transform ${index === active ? "text-accent" : "opacity-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"}`} /></button>)}
      </div>
      <div className="relative min-h-[23rem] overflow-hidden rounded-[1.6rem] bg-[#20221e] p-7 text-[#f3f2ed] sm:min-h-[26rem] sm:p-10" role="tabpanel" id="chapter-panel" aria-labelledby={`chapter-tab-${active}`}>
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-[#d8fa70]/30" aria-hidden="true" /><div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-[#d8fa70]/30" aria-hidden="true" />
        <AnimatePresence mode="wait"><motion.div key={chapter.number} initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.28, ease: "easeOut" }} className="relative flex h-full min-h-[19rem] flex-col justify-between sm:min-h-[20rem]">
          <div><p className="font-mono text-sm text-[#d8fa70]">{chapter.number} / 04 &nbsp; {chapter.label}</p><h3 className="mt-12 max-w-xl font-serif text-4xl italic leading-tight sm:text-5xl">{chapter.title}</h3><p className="mt-5 max-w-xl text-base leading-7 text-[#c5c8bd]">{chapter.text}</p></div>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-5 border-t border-white/20 pt-5"><div><p className="max-w-md text-sm leading-6 text-[#c5c8bd]">{chapter.detail}</p><Link href={chapter.href} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#d8fa70] transition hover:gap-3 hover:text-white">{chapter.action} <ArrowRight size={16} /></Link></div><div className="flex gap-2"><button type="button" onClick={previous} aria-label="Previous chapter" className="grid h-10 w-10 place-items-center rounded-full border border-white/30 transition hover:bg-white/15"><ChevronLeft size={18} /></button><button type="button" onClick={next} aria-label="Next chapter" className="grid h-10 w-10 place-items-center rounded-full border border-white/30 transition hover:bg-white/15"><ChevronRight size={18} /></button></div></div>
        </motion.div></AnimatePresence>
        <div className="absolute inset-x-0 bottom-0 flex h-1" aria-hidden="true">{chapters.map((item, index) => <span key={item.number} className={`flex-1 transition-colors duration-300 ${index <= active ? "bg-[#d8fa70]" : "bg-white/15"}`} />)}</div>
      </div>
    </div>
  </section>;
}
