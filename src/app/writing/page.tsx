import Link from "next/link";
import { FileText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

const articles = [{ slug: "building-source-bound-systems", title: "Building source-bound engineering systems", summary: "Why evidence-first content makes a technical platform more credible.", readTime: "2 min read" }];

export default function WritingPage() { return <main className="mx-auto max-w-5xl px-6 py-16 lg:px-8"><PageHeading eyebrow="Writing" title="Notes on making technical work legible." /><div className="mt-12 divide-y divide-line border-y border-line">{articles.map((article) => <Link key={article.slug} href={`/writing/${article.slug}`} className="group grid gap-4 py-7 sm:grid-cols-[auto_1fr_auto] sm:items-center"><FileText className="text-accent" size={19} /><div><h2 className="text-xl font-medium group-hover:text-accent">{article.title}</h2><p className="mt-2 text-sm text-muted">{article.summary}</p></div><span className="text-sm text-zinc-500">{article.readTime}</span></Link>)}</div></main>; }
