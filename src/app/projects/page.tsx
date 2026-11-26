import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { additionalProjectTitles, projects } from "@/lib/content";

const groups = [
  { title: "Product & platform systems", slugs: ["nexus", "polarisdb", "aegisproxy", "astraniti", "ubid-mesh", "complylens", "sentinel", "sahayak-ai"] },
  { title: "AI & research systems", slugs: ["molgen", "qneurogen", "anpr", "spy-forecasting", "tinytransformer"] },
  { title: "Evidence & decision systems", slugs: ["specgraph", "sat-sa", "payzen", "setu"] },
  { title: "Open source", slugs: ["langchain-tool-authorization"] },
];

export default function ProjectsPage() {
  return <main className="mx-auto max-w-7xl px-5 pb-24 pt-14 sm:px-8"><header className="border-b border-line pb-12"><p className="editorial-label">The work / An index</p><h1 className="mt-5 max-w-4xl text-5xl font-medium leading-[1.02] tracking-[-.065em] sm:text-7xl">Things I&apos;ve made, <span className="font-serif font-normal italic text-accent">and how they work.</span></h1><p className="mt-7 max-w-2xl text-lg leading-8 text-muted">Products, platforms, and experiments. Open any project for its implementation record, technology, and system flow.</p></header><div className="space-y-16 pt-14">{groups.map((group) => { const listedProjects = group.slugs.map((slug) => projects.find((project) => project.slug === slug)).filter((project): project is (typeof projects)[number] => Boolean(project)); return <section key={group.title}><div className="mb-5 flex items-baseline justify-between gap-4"><h2 className="text-2xl font-medium tracking-tight">{group.title}</h2><span className="text-sm text-muted">{listedProjects.length} projects</span></div><div className="border-t border-line">{listedProjects.map((project) => <Link key={project.slug} href={`/projects/${project.slug}`} className="index-link group grid gap-3 border-b border-line py-6 sm:grid-cols-[1fr_1.4fr_auto] sm:items-center"><div><p className="editorial-label">{project.category}</p><h3 className="mt-2 text-2xl font-medium tracking-tight">{project.title}</h3></div><p className="max-w-lg text-sm leading-6 text-muted">{project.summary}</p><ArrowUpRight size={20} className="text-accent transition group-hover:translate-x-1 group-hover:-translate-y-1" /></Link>)}</div></section>; })}</div><section className="mt-16 border-t border-line pt-8"><p className="editorial-label">Also explored</p><p className="mt-4 max-w-3xl text-sm leading-7 text-muted">{additionalProjectTitles.join(" · ")}</p></section></main>;
}
