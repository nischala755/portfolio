"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, MapPin } from "lucide-react";
import { useState } from "react";
import { experiences } from "@/lib/content";

export function ExperienceTimeline() {
  const [activeIndex, setActiveIndex] = useState(0); const active = experiences[activeIndex];
  return <div className="mt-12 grid gap-5 lg:grid-cols-[.82fr_1.18fr]"><div className="space-y-2">{experiences.map((experience, index) => <button type="button" key={experience.organisation} onClick={() => setActiveIndex(index)} className={`w-full rounded-xl border p-4 text-left transition ${activeIndex === index ? "border-blue-300/35 bg-blue-400/[.08]" : "border-line bg-panel hover:border-zinc-600"}`}><p className="text-xs text-accent">0{index + 1} · {experience.dates}</p><p className="mt-2 text-sm font-medium">{experience.organisation}</p><p className="mt-1 text-xs text-muted">{experience.role}</p></button>)}</div><motion.article key={active.organisation} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }} className="relative overflow-hidden rounded-2xl border border-line bg-panel p-6 sm:p-8"><div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blue-400/10 blur-3xl" /><div className="relative"><div className="flex items-start justify-between gap-4"><div><p className="text-xs uppercase tracking-[.14em] text-accent">{active.dates}</p><h2 className="mt-4 text-3xl font-medium tracking-tight">{active.organisation}</h2><p className="mt-2 text-base text-zinc-300">{active.role}</p></div><BriefcaseBusiness className="text-blue-200" size={22} /></div><p className="mt-5 inline-flex items-center gap-2 text-sm text-muted"><MapPin size={15} /> {active.location}</p><div className="mt-9 space-y-4 border-t border-line pt-6">{active.highlights.map((highlight) => <p key={highlight} className="flex gap-3 text-sm leading-7 text-zinc-300"><ArrowUpRight size={16} className="mt-1 shrink-0 text-accent" />{highlight}</p>)}</div><p className="mt-8 text-xs text-zinc-600">Verified from {active.source}</p></div></motion.article></div>;
}
