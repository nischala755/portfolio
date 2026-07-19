"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, BookOpen, Bot, BriefcaseBusiness, CircleX, FileBadge, GraduationCap, MessageSquareQuote, Trophy, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const destinations = [
  { label: "Work", href: "/projects", icon: BriefcaseBusiness }, { label: "Research", href: "/research", icon: BookOpen }, { label: "Experience", href: "/experience", icon: Award }, { label: "Achievements", href: "/achievements", icon: Trophy }, { label: "Credentials", href: "/certifications", icon: FileBadge }, { label: "Endorsements", href: "/endorsements", icon: MessageSquareQuote }, { label: "Skills", href: "/skills", icon: GraduationCap }, { label: "About", href: "/about", icon: UserRound }, { label: "Assistant", href: "/assistant", icon: Bot },
] as const;

const cardMotion = { hidden: { opacity: 0, y: 8 }, visible: (index: number) => ({ opacity: 1, y: 0, transition: { delay: 0.12 + index * 0.035, duration: 0.24 } }) };

export function StartHereLauncher() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 650);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  function dismiss() { setOpen(false); }

  return <AnimatePresence>{open && <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[#201f1b]/25 px-5 backdrop-blur-[3px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={dismiss} role="presentation"><motion.section role="dialog" aria-modal="true" aria-labelledby="start-here-title" className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-line bg-panel p-6 shadow-[0_24px_70px_rgba(40,35,28,.2)] sm:p-8" initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.28, ease: "easeOut" }} onClick={(event) => event.stopPropagation()}><div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-blue-300/20 blur-3xl" /><button ref={closeButtonRef} type="button" onClick={(event) => { event.stopPropagation(); dismiss(); }} className="absolute right-5 top-5 z-10 rounded-full p-2 text-muted transition hover:bg-[#ede8df] hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" aria-label="Close start here menu"><CircleX size={18} /></button><div className="relative flex items-center gap-5"><div className="relative grid h-16 w-16 shrink-0 place-items-center"><motion.span className="absolute inset-0 rounded-full border border-accent/35" animate={reduceMotion ? undefined : { rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} /><motion.span className="absolute -right-1 top-3 h-2.5 w-2.5 rounded-full bg-accent" animate={reduceMotion ? undefined : { scale: [1, 1.35, 1] }} transition={{ duration: 1.8, repeat: Infinity }} /><span className="absolute inset-2 block overflow-hidden rounded-full border border-panel shadow-sm"><Image src="/images/nischala-gs-profile.png" alt="Nischala G. S." fill sizes="48px" className="object-cover object-[center_24%]" /></span></div><div><p className="text-xs uppercase tracking-[.16em] text-accent">Nischala G. S.</p><h2 id="start-here-title" className="mt-1 text-xl font-medium tracking-tight">Start wherever feels useful.</h2><p className="mt-1 text-sm text-muted">A guided way into the portfolio.</p></div></div><motion.div className="relative mt-7 grid gap-2 sm:grid-cols-2" initial="hidden" animate="visible">{destinations.map(({ label, href, icon: Icon }, index) => <motion.div key={href} variants={cardMotion} custom={index}><Link href={href} onClick={dismiss} className="group flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 transition hover:border-line hover:bg-canvas"><motion.span className="grid h-9 w-9 place-items-center rounded-full bg-[#eae5db] text-accent transition group-hover:bg-[#dce8f5]" whileHover={reduceMotion ? undefined : { rotate: 8, scale: 1.08 }}><Icon size={17} /></motion.span><span className="text-sm font-medium">{label}</span><span className="ml-auto text-muted transition group-hover:translate-x-0.5 group-hover:text-accent">&rarr;</span></Link></motion.div>)}</motion.div><button type="button" onClick={dismiss} className="relative mt-6 text-sm text-muted transition hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Continue to the homepage</button></motion.section></motion.div>}</AnimatePresence>;
}
