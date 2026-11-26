"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SearchDialog } from "@/components/search-dialog";
import { profileLinks } from "@/lib/links";

const primaryNavigation = [["Work", "/projects"], ["Research", "/research"], ["About", "/about"]] as const;
const moreNavigation = [["Experience", "/experience"], ["Achievements", "/achievements"], ["Credentials", "/certifications"], ["Endorsements", "/endorsements"], ["Skills", "/skills"], ["Assistant", "/assistant"], ["Recruiter view", "/recruiter"]] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkClass = (href: string) => `rounded-full px-4 py-2 text-sm transition ${isActive(href) ? "bg-ink text-white" : "text-muted hover:bg-[#e1eee7] hover:text-ink"}`;

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const close = (event: MouseEvent) => { if (!moreRef.current?.contains(event.target as Node)) setMoreOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setMoreOpen(false); setMenuOpen(false); } };
    document.addEventListener("mousedown", close);
    window.addEventListener("keydown", escape);
    return () => { document.removeEventListener("mousedown", close); window.removeEventListener("keydown", escape); };
  }, []);

  return <header className="sticky top-0 z-40 mx-auto flex w-full max-w-7xl items-center justify-between border-b border-line bg-canvas/95 px-5 py-4 backdrop-blur-md sm:px-8"><Link href="/" className="text-base font-semibold tracking-tight">Nischala G. S<span className="text-accent">.</span></Link><nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">{primaryNavigation.map(([label, href]) => <Link key={href} href={href} className={linkClass(href)}>{label}</Link>)}<div className="relative" ref={moreRef}><button type="button" onClick={() => setMoreOpen((value) => !value)} className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm transition ${moreNavigation.some(([, href]) => isActive(href)) ? "bg-ink text-white" : "text-muted hover:bg-[#e1eee7] hover:text-ink"}`} aria-expanded={moreOpen} aria-controls="more-navigation">More <ChevronDown size={14} className={`transition ${moreOpen ? "rotate-180" : ""}`} /></button>{moreOpen && <div id="more-navigation" className="absolute right-0 top-12 z-50 w-52 rounded-2xl border border-line bg-panel p-2 shadow-[0_18px_45px_rgba(40,35,28,.14)]">{moreNavigation.map(([label, href]) => <Link key={href} href={href} onClick={() => setMoreOpen(false)} className={`block ${linkClass(href)}`}>{label}</Link>)}</div>}</div><a href={profileLinks.resume} className="ml-1 rounded-full px-4 py-2 text-sm text-muted transition hover:bg-[#e1eee7] hover:text-ink">Résumé</a></nav><div className="flex items-center gap-2"><SearchDialog /><button type="button" onClick={() => setMenuOpen((value) => !value)} className="rounded-full border border-line p-2 text-muted transition hover:text-ink md:hidden" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X size={17} /> : <Menu size={17} />}</button></div>{menuOpen && <div id="mobile-navigation" className="absolute left-5 right-5 top-[4.5rem] max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-line bg-panel p-5 shadow-[0_18px_45px_rgba(40,35,28,.14)] md:hidden"><p className="editorial-label px-3">Explore</p><nav aria-label="Mobile navigation" className="mt-3 grid grid-cols-2 gap-1">{[...primaryNavigation, ...moreNavigation].map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)} className={`block ${linkClass(href)}`}>{label}</Link>)}</nav><a href={profileLinks.resume} onClick={() => setMenuOpen(false)} className="mt-3 block border-t border-line px-3 pt-4 text-sm font-medium text-accent">View résumé</a></div>}</header>;
}
