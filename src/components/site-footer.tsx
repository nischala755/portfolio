"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profileLinks } from "@/lib/links";

export function SiteFooter() {
  const pathname = usePathname(); if (pathname === "/") return null;
  return <footer className="mx-auto mt-16 flex max-w-6xl flex-col gap-4 border-t border-line px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between lg:px-8"><p>© {new Date().getFullYear()} Nischala G. S.</p><div className="flex flex-wrap gap-x-4 gap-y-2"><Link href="/about" className="hover:text-ink">About</Link><Link href="/recruiter" className="hover:text-ink">Recruiter view</Link><a href={profileLinks.email} className="hover:text-ink">Email</a><a href={profileLinks.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink">LinkedIn</a><a href={profileLinks.github} target="_blank" rel="noreferrer" className="hover:text-ink">GitHub</a><a href={profileLinks.resume} target="_blank" rel="noreferrer" className="hover:text-ink">Résumé</a></div></footer>;
}
