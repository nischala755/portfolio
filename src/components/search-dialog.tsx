"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { KeyboardEvent, useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { searchPortfolio } from "@/lib/search-index";

export function SearchDialog() {
  const [open, setOpen] = useState(false); const [query, setQuery] = useState(""); const router = useRouter();
  useEffect(() => { const handler = (event: globalThis.KeyboardEvent) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setOpen(true); } if (event.key === "Escape") setOpen(false); }; window.addEventListener("keydown", handler); return () => window.removeEventListener("keydown", handler); }, []);
  const results = searchPortfolio(query);
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) { if (event.key === "Enter" && results[0]) { event.preventDefault(); router.push(results[0].href); setOpen(false); } }
  return <><button aria-label="Search portfolio" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-muted transition hover:border-[#b8b0a4] hover:text-ink"><Search size={14} />Search <kbd className="hidden rounded border border-line px-1 text-[10px] sm:inline">Ctrl K</kbd></button>{open && <div className="fixed inset-0 z-50 grid place-items-start bg-[#463e35]/20 px-4 pt-[12vh] backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Search portfolio" onMouseDown={() => setOpen(false)}><div className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_20px_60px_rgba(40,35,28,.18)]" onMouseDown={(event) => event.stopPropagation()}><div className="flex items-center gap-3 border-b border-line px-4"><Search className="text-muted" size={18} /><input autoFocus value={query} onKeyDown={handleKeyDown} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects, skills, research…" className="h-14 min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-[#9a9388]" /><button onClick={() => setOpen(false)} aria-label="Close search"><X className="text-muted" size={18} /></button></div><div className="max-h-80 overflow-y-auto p-2">{results.map((result) => <Link onClick={() => setOpen(false)} href={result.href} key={`${result.category}-${result.title}`} className="block rounded-xl px-3 py-3 transition hover:bg-[#f1ece3]"><p className="text-xs text-accent">{result.category}</p><p className="mt-1 text-sm font-medium text-ink">{result.title}</p><p className="mt-1 line-clamp-1 text-xs text-muted">{result.summary}</p></Link>)}{results.length === 0 && <p className="px-3 py-8 text-center text-sm text-muted">No verified portfolio record matches that query.</p>}</div></div></div>}</>;
}
