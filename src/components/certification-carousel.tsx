"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const certifications = [
  { image: "/cert/comptia.jpg", title: "CompTIA Security+ preparation course", issuer: "Udemy", skills: ["Cybersecurity", "Security operations", "Risk management"] },
  { image: "/cert/1781615287261.jpg", title: "Data Engineering Professional Certificate", issuer: "Snowflake", skills: ["Data engineering", "Cloud data"] },
  { image: "/cert/1781615337127.jpg", title: "Generative AI Professional Certificate", issuer: "Snowflake", skills: ["Generative AI", "LLM concepts"] },
  { image: "/cert/1779520891528.jpg", title: "Microsoft Azure Essentials Professional Certificate", issuer: "Microsoft & LinkedIn", skills: ["Microsoft Azure", "Cloud computing"] },
  { image: "/cert/1779628197200.jpg", title: "Microsoft Security Essentials Professional Certificate", issuer: "Microsoft & LinkedIn", skills: ["Cybersecurity", "Security foundations"] },
  { image: "/cert/1781615389012.jpg", title: "Network Automation Professional Certificate", issuer: "Arista Networks", skills: ["Network automation", "Infrastructure"] },
  { image: "/cert/1781615563691.jpg", title: "Java Foundations Professional Certificate", issuer: "JetBrains", skills: ["Java", "Software development"] },
  { image: "/cert/1781615965333.jpg", title: "Python for Data Science Professional Certificate", issuer: "Anaconda", skills: ["Python", "Data science", "Machine learning"] },
  { image: "/cert/1781615711697.jpg", title: "DevOps Professional Certificate", issuer: "PagerDuty & LinkedIn", skills: ["DevOps", "Incident management", "Delivery"] },
  { image: "/cert/1781615462987.jpg", title: "Ubuntu Linux Professional Certificate", issuer: "Canonical", skills: ["Linux", "Command line", "Infrastructure"] },
];

export function CertificationCarousel() {
  const [activeIndex, setActiveIndex] = useState(0); const [isPlaying, setIsPlaying] = useState(true);
  const active = certifications[activeIndex];
  const select = (index: number) => setActiveIndex((index + certifications.length) % certifications.length);
  useEffect(() => { if (!isPlaying) return; const timer = window.setInterval(() => select(activeIndex + 1), 6500); return () => window.clearInterval(timer); }, [activeIndex, isPlaying]);
  return <section className="mt-12 overflow-hidden rounded-3xl border border-line bg-panel"><div className="grid lg:grid-cols-[1.08fr_.92fr]"><div className="relative min-h-[20rem] bg-zinc-100 p-4 sm:min-h-[30rem] sm:p-7"><AnimatePresence mode="wait"><motion.div key={active.image} initial={{ opacity: 0, scale: .985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.01 }} transition={{ duration: .35 }} className="absolute inset-4 sm:inset-7"><Image src={active.image} alt={`${active.title} certificate`} fill sizes="(min-width: 1024px) 52vw, 100vw" className="object-contain" priority={activeIndex === 0} /></motion.div></AnimatePresence><div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-100 to-transparent" /></div><div className="relative flex flex-col p-6 sm:p-9"><div className="flex items-center justify-between"><div className="flex items-center gap-2 text-xs uppercase tracking-[.16em] text-accent"><Award size={16} /> Featured credential</div><p className="text-xs text-zinc-500">{String(activeIndex + 1).padStart(2, "0")} / {String(certifications.length).padStart(2, "0")}</p></div><AnimatePresence mode="wait"><motion.div key={active.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22 }}><p className="mt-12 text-sm text-accent">{active.issuer}</p><h2 className="mt-3 max-w-md text-3xl font-medium leading-tight tracking-[-.04em] sm:text-4xl">{active.title}</h2><div className="mt-7 flex flex-wrap gap-2">{active.skills.map((skill) => <span key={skill} className="rounded-full border border-line bg-white/[.03] px-3 py-1.5 text-xs text-zinc-300">{skill}</span>)}</div></motion.div></AnimatePresence><div className="mt-auto pt-12"><div className="flex items-center justify-between"><div className="flex gap-2">{certifications.map((certificate, index) => <button key={certificate.title} type="button" aria-label={`Show ${certificate.title}`} onClick={() => select(index)} className={`h-1.5 rounded-full transition-all ${activeIndex === index ? "w-7 bg-blue-200" : "w-1.5 bg-zinc-700 hover:bg-zinc-500"}`} />)}</div><button type="button" onClick={() => setIsPlaying((value) => !value)} className="rounded-lg border border-line p-2 text-zinc-400 transition hover:text-white" aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}>{isPlaying ? <Pause size={15} /> : <Play size={15} />}</button></div><div className="mt-5 flex gap-2"><button type="button" onClick={() => select(activeIndex - 1)} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-zinc-300 transition hover:bg-white/[.05]"> <ChevronLeft size={16} /> Previous</button><button type="button" onClick={() => select(activeIndex + 1)} className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-canvas transition hover:bg-zinc-200">Next <ChevronRight size={16} /></button></div></div></div></div></section>;
}
