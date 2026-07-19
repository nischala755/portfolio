import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SourceBoundSystems from "@/content/writing/building-source-bound-systems.mdx";

const articles = { "building-source-bound-systems": { title: "Building source-bound engineering systems", Content: SourceBoundSystems } };

export function generateStaticParams() { return Object.keys(articles).map((slug) => ({ slug })); }

export default async function WritingDetail({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const article = articles[slug as keyof typeof articles]; if (!article) notFound(); const Content = article.Content; return <article className="prose prose-invert prose-zinc mx-auto max-w-3xl px-6 py-14 prose-headings:tracking-tight prose-a:text-accent lg:px-8"><Link href="/writing" className="not-prose inline-flex items-center gap-2 text-sm text-muted hover:text-ink"><ArrowLeft size={15} />Writing</Link><div className="mt-12"><Content /></div></article>; }
