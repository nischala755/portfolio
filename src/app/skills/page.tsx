import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SkillConstellation } from "@/components/skill-constellation";
import { PageHeading } from "@/components/page-heading";

export default function SkillsPage() {
  return <main className="mx-auto max-w-6xl px-6 py-16 lg:px-8"><PageHeading eyebrow="Skills" title="A technical toolkit, connected to real work." /><p className="mt-5 max-w-2xl leading-7 text-muted">Explore a domain, see the technologies within it, and follow the evidence into the projects where they are used.</p><SkillConstellation /><p className="mt-8 text-sm text-muted">For the complete certification record, visit <Link href="/certifications" className="text-accent hover:text-blue-200">Credentials <ArrowUpRight className="inline" size={14} /></Link>.</p></main>;
}
