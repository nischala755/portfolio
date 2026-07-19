"use client";

import { motion } from "framer-motion";
import { ChevronRight, CircleDot, Database, Layers3, Workflow } from "lucide-react";
import { useState } from "react";
import type { ArchitectureNode } from "@/lib/project-architectures";

const icons = { input: CircleDot, process: Workflow, data: Database, output: Layers3 };
const colors = { input: "border-sky-300/25 bg-sky-400/[.08]", process: "border-violet-300/25 bg-violet-400/[.08]", data: "border-amber-300/25 bg-amber-400/[.08]", output: "border-emerald-300/25 bg-emerald-400/[.08]" };

export function ProjectArchitectureDiagram({ title, nodes }: { title: string; nodes: ArchitectureNode[] }) {
  const [activeIndex, setActiveIndex] = useState(0); const active = nodes[activeIndex]; const Icon = icons[active.kind];
  return <section className="mt-6 overflow-hidden rounded-2xl border border-line bg-panel"><div className="flex flex-col gap-3 border-b border-line p-6 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs uppercase tracking-[.16em] text-accent">Documented system flow</p><h2 className="mt-2 text-xl font-medium">How {title} is structured</h2></div><p className="text-xs text-muted">Select a node to inspect its role.</p></div><div className="p-5 sm:p-7"><div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">{nodes.map((node, index) => { const NodeIcon = icons[node.kind]; return <div className="flex items-center gap-2" key={node.label}><button type="button" onClick={() => setActiveIndex(index)} className={`min-w-32 rounded-xl border p-3 text-left transition sm:min-w-36 ${index === activeIndex ? colors[node.kind] : "border-line bg-canvas hover:border-zinc-500"}`}><NodeIcon size={15} className="text-accent" /><p className="mt-3 text-xs font-medium leading-5 text-zinc-200">{node.label}</p></button>{index < nodes.length - 1 && <ChevronRight size={16} className="hidden text-zinc-600 sm:block" />}</div>; })}</div><motion.div key={active.label} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .2 }} className={`mt-7 flex items-start gap-3 rounded-xl border p-4 ${colors[active.kind]}`}><Icon size={18} className="mt-0.5 shrink-0 text-accent" /><div><p className="text-sm font-medium">{active.label}</p><p className="mt-1 text-sm leading-6 text-zinc-300">{active.detail}</p></div></motion.div></div></section>;
}
