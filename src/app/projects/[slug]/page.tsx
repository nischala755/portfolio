import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/lib/content";
import { ProjectReadmePanel } from "@/components/project-readme-panel";
import { ProjectArchitectureDiagram } from "@/components/project-architecture-diagram";
import { projectArchitectures } from "@/lib/project-architectures";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <main className="mx-auto max-w-4xl px-6 py-14 lg:px-8"><Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-ink"><ArrowLeft size={15} />All projects</Link><div className="mt-14 rounded-2xl border border-line bg-panel p-7 sm:p-10"><p className="text-sm text-accent">{project.category}</p><h1 className="mt-4 text-4xl font-medium tracking-[-.05em] sm:text-6xl">{project.title}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{project.summary}</p>{project.metric && <p className="mt-8 inline-block rounded-full border border-emerald-400/20 bg-emerald-400/[.06] px-4 py-2 text-sm text-emerald-300">{project.metric}</p>}</div><ProjectArchitectureDiagram title={project.title} nodes={projectArchitectures[project.slug]} /><ProjectReadmePanel title={project.title} details={project.details} stack={project.stack} liveUrl={project.liveUrl} demoUrl={project.demoUrl} repositoryUrl={project.repositoryUrl} notebookUrl={project.notebookUrl} /><p className="mt-10 text-xs text-muted">Source: supplied {project.source}. This is a concise visualization of documented components, not a full internal deployment blueprint.</p></main>;
}
