import { ExperienceTimeline } from "@/components/experience-timeline";
import { PageHeading } from "@/components/page-heading";

export default function ExperiencePage() {
  return <main className="mx-auto max-w-6xl px-6 py-16 lg:px-8"><PageHeading eyebrow="Experience" title="Technical work shaped by real systems and real constraints." /><p className="mt-5 max-w-2xl leading-7 text-muted">Select a role to explore the systems, engineering decisions, and learning from each engagement.</p><ExperienceTimeline /></main>;
}
