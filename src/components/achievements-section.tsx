import { ArrowUpRight, Award, GraduationCap, Trophy, Users } from "lucide-react";
import { AchievementGallery } from "@/components/achievement-gallery";
import { competitionHighlights, leadershipHighlights } from "@/lib/content";

const figures = [["4×", "hackathon awardee"], ["5", "top-10 finishes"], ["7", "best-student semesters"]] as const;

export function AchievementsSection() {
  return <section id="achievements" className="border-y border-line py-20">
    <div className="mx-auto max-w-6xl px-6 lg:px-8">
      <header className="max-w-3xl"><p className="editorial-label inline-flex items-center gap-2"><Trophy size={17} /> Achievements</p><h1 className="mt-5 text-4xl font-medium leading-tight tracking-[-.05em] sm:text-6xl">Recognition earned <span className="font-serif font-normal italic text-accent">along the way.</span></h1><p className="mt-5 max-w-2xl text-base leading-7 text-muted">Competition, consistent study, and communities built with others.</p></header>
      <div className="mt-12 grid grid-cols-3 border-y border-line">{figures.map(([value, label]) => <div key={label} className="border-r border-line px-3 py-7 first:pl-0 last:border-r-0 sm:px-8"><p className="text-4xl font-medium tracking-tight sm:text-5xl">{value}</p><p className="mt-2 text-xs leading-5 text-muted sm:text-sm">{label}</p></div>)}</div>
      <div className="mt-14 grid gap-12 lg:grid-cols-[1.05fr_.95fr]">
        <section><h2 className="flex items-center gap-2 text-xl font-medium"><Award size={19} className="text-accent" /> Competitive & academic</h2><ol className="mt-6 border-t border-line">{competitionHighlights.map(([title, detail], index) => <li key={title} className="grid grid-cols-[2rem_1fr] gap-4 border-b border-line py-5"><span className="pt-1 text-xs font-medium text-accent">{String(index + 1).padStart(2, "0")}</span><div><h3 className="font-medium">{title}</h3><p className="mt-1 text-sm leading-6 text-muted">{detail}</p></div></li>)}</ol><div className="mt-6 flex gap-3 text-sm leading-6 text-muted"><GraduationCap size={18} className="mt-1 shrink-0 text-accent" /><p>Amazon ML Summer School · ICSC Bronze Honour · two patent filings · VTU Inter-College Fest runner-up.</p></div></section>
        <section><h2 className="flex items-center gap-2 text-xl font-medium"><Users size={19} className="text-accent" /> Leadership & volunteering</h2><div className="mt-6 border-t border-line">{leadershipHighlights.map(([title, detail], index) => <article key={title} className="grid grid-cols-[2rem_1fr] gap-4 border-b border-line py-5"><span className="pt-1 text-xs font-medium text-accent">{String(index + 1).padStart(2, "0")}</span><div><h3 className="font-medium leading-6">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{detail}</p></div></article>)}</div><a href="/experience" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">Explore experience <ArrowUpRight size={16} /></a></section>
      </div>
      <AchievementGallery />
    </div>
  </section>;
}
