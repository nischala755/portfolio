import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  MoveRight,
  Quote,
  Sparkles,
} from "lucide-react";
import { projects } from "@/lib/content";
import { profileLinks } from "@/lib/links";
import { StartHereLauncher } from "@/components/start-here-launcher";

const featuredSlugs = ["nexus", "ubid-mesh", "qneurogen"];
const featuredProjects = featuredSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is (typeof projects)[number] => Boolean(project));

const facts = [
  ["9.94", "CGPA / 10"],
  ["3", "national wins"],
  ["10", "Top-5 finishes"],
  ["4", "publication records"],
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <div className="noise" aria-hidden="true" />
      <StartHereLauncher />

      <section className="mx-auto max-w-6xl px-6 pb-12 pt-8 lg:px-8 lg:pb-16 lg:pt-10">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_.7fr] lg:items-start">
          <div>
            <p className="text-xs uppercase tracking-[.18em] text-accent">
              Nischala G. S. &middot; Bengaluru, India
            </p>
            <h1 className="mt-5 max-w-4xl text-5xl font-medium tracking-[-.065em] sm:text-6xl lg:text-[4.75rem] lg:leading-[.92]">
              Engineering ideas
              <br />
              into useful systems<span className="text-accent">.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
              I build applied AI and backend systems with a practical bias: understand the constraint, make the work measurable, and leave it easier to use than before.
            </p>

            <blockquote className="mt-5 max-w-xl text-base italic leading-7 text-[#49443c]">
              &ldquo;Good engineering makes the complex clear, the useful reliable, and the next decision easier.&rdquo;
            </blockquote>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/projects" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-canvas transition hover:bg-[#393731]">
                View selected work <MoveRight size={16} />
              </Link>
              <a href={profileLinks.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm transition hover:bg-[#ede8df]">
                <FileText size={16} /> R&eacute;sum&eacute;
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              <a className="inline-flex items-center gap-1.5 hover:text-ink" href={profileLinks.email}><Mail size={14} /> Email</a>
              <a className="inline-flex items-center gap-1.5 hover:text-ink" href={profileLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={14} /> LinkedIn</a>
              <a className="inline-flex items-center gap-1.5 hover:text-ink" href={profileLinks.github} target="_blank" rel="noreferrer"><Github size={14} /> GitHub</a>
            </div>
          </div>

          <aside className="justify-self-start lg:justify-self-end lg:pt-16">
            <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-panel p-2 shadow-[0_16px_40px_rgba(40,35,28,.08)]">
              <Image src="/images/nischala-gs-profile.png" alt="Nischala G. S." width={800} height={800} priority className="aspect-[4/5] w-full rounded-xl object-cover" />
              <div className="absolute inset-x-5 bottom-5 rounded-xl border border-white/15 bg-[#201f1b]/88 px-4 py-3 backdrop-blur">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-white">AI &amp; ML Engineering</p>
                  <Sparkles size={16} className="text-blue-200" />
                </div>
                <p className="mt-1 text-xs text-white/70">BNM Institute of Technology</p>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-12 grid border-y border-line sm:grid-cols-4">
          {facts.map(([value, label]) => (
            <div key={label} className="border-b border-line py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0">
              <p className="text-3xl font-medium tracking-tight">{value}</p>
              <p className="mt-1 text-xs uppercase tracking-[.14em] text-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[.18em] text-accent">Selected work</p>
            <h2 className="mt-4 text-4xl font-medium tracking-[-.05em] sm:text-5xl">A few systems,<br />properly explored.</h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-muted">Each project opens into a source-backed implementation record and an interactive system flow.</p>
        </div>
        <div>
          {featuredProjects.map((project, index) => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="group grid gap-5 border-b border-line py-8 transition sm:grid-cols-[4rem_1fr_auto] sm:items-center">
              <p className="text-sm text-zinc-600">0{index + 1}</p>
              <div>
                <p className="text-xs uppercase tracking-[.14em] text-accent">{project.category}</p>
                <h3 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">{project.title}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{project.summary}</p>
              </div>
              <ArrowUpRight size={22} className="text-zinc-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink" />
            </Link>
          ))}
        </div>
        <Link href="/projects" className="mt-8 inline-flex items-center gap-2 text-sm text-accent hover:text-[#163e70]">All projects <ArrowUpRight size={15} /></Link>
      </section>

      <section className="border-y border-line bg-white/35">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[.18em] text-accent"><Quote size={16} /> Working approach</div>
            <h2 className="mt-5 max-w-2xl text-4xl font-medium leading-tight tracking-[-.05em] sm:text-5xl">Build with care. Explain with clarity. Improve what people rely on.</h2>
          </div>
          <div className="space-y-7 text-sm leading-7 text-muted">
            <p><span className="text-ink">Begin with context.</span> The right system starts with the people, constraints, and outcome it must serve.</p>
            <p><span className="text-ink">Make the work legible.</span> Favor decisions that can be measured, explained, and improved over time.</p>
            <p><span className="text-ink">Stay open to revision.</span> Use experiments and feedback to turn learning into better engineering.</p>
            <Link href="/about" className="inline-flex items-center gap-2 text-accent hover:text-[#163e70]">More about me <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>&copy; {new Date().getFullYear()} Nischala G. S.</p>
        <div className="flex gap-4">
          <a href={profileLinks.email} className="hover:text-ink">Email</a>
          <a href={profileLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profileLinks.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </footer>
    </main>
  );
}
