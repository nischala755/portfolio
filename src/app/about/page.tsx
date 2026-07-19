import Image from "next/image";
import Link from "next/link";
import { BookOpenText, GraduationCap, UsersRound } from "lucide-react";
import { CapabilityExplorer, ReachOutForm } from "@/components/about-interactive";
import { PageHeading } from "@/components/page-heading";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
      <PageHeading eyebrow="More about me" title="An engineer who values useful systems and the people around them." />

      <div className="mt-12 grid items-start gap-4 lg:grid-cols-[1.1fr_.9fr]">
        <section className="relative overflow-hidden rounded-2xl border border-line bg-panel p-7 sm:p-9">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-400/[.08] blur-3xl" />
          <p className="relative max-w-2xl text-lg leading-8 text-zinc-300">I&rsquo;m Nischala G. S., an Artificial Intelligence &amp; Machine Learning undergraduate at BNM Institute of Technology, Bengaluru. I work across backend systems, applied AI, computer vision, generative AI, and research engineering.</p>
          <p className="relative mt-5 max-w-2xl leading-7 text-muted">Beyond coursework and engineering projects, I write, host conversations, and build technical communities. I try to make complex work understandable, measurable, and worth sharing.</p>
          <div className="relative mt-9 flex flex-wrap gap-3">
            <Link href="/achievements" className="rounded-full border border-line px-4 py-2 text-sm text-zinc-300 transition hover:bg-[#ede8df]">Achievements</Link>
            <Link href="/endorsements" className="rounded-full border border-line px-4 py-2 text-sm text-zinc-300 transition hover:bg-[#ede8df]">Endorsements</Link>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-[.75fr_1.25fr] lg:grid-cols-1">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-panel p-2">
            <Image src="/images/nischala-gs-profile.png" alt="Nischala G. S." width={800} height={800} className="aspect-[16/10] w-full rounded-xl object-cover object-[center_30%] lg:aspect-[16/8]" />
          </div>
          <div className="rounded-2xl border border-line bg-white/[.02] p-6">
            <GraduationCap className="text-accent" size={20} />
            <h2 className="mt-5 text-xl font-medium">Education</h2>
            <p className="mt-3 text-sm leading-6 text-muted">B.E. in Artificial Intelligence &amp; Machine Learning<br />BNM Institute of Technology, Bengaluru<br />2023 &mdash; 2027</p>
            <p className="mt-4 text-sm text-emerald-700">CGPA: 9.94 / 10 &middot; Semesters I&ndash;VI</p>
          </div>
        </section>
      </div>

      <section className="mt-16 grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-line bg-panel p-7"><UsersRound className="text-accent" size={20} /><h2 className="mt-7 text-xl font-medium">Community &amp; leadership</h2><p className="mt-3 text-sm leading-7 text-muted">Chair, IEEE Computational Intelligence Society at BNMIT; Secretary and Events Head, TechIT Coding Club; and a volunteer with NSS and Youth4Parivarthan.</p></article>
        <article className="rounded-2xl border border-line bg-panel p-7"><BookOpenText className="text-accent" size={20} /><h2 className="mt-7 text-xl font-medium">Learning in public</h2><p className="mt-3 text-sm leading-7 text-muted">Published eight books, hosted a podcast with over one lakh Spotify views, and continue to document ideas through projects, research, and community work.</p></article>
      </section>

      <CapabilityExplorer />
      <ReachOutForm />
    </main>
  );
}
