import type { Metadata } from "next";
import "./globals.css";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteMotion } from "@/components/site-motion";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Nischala G. S. Engineering Platform", template: "%s" },
  description: "Applied AI, intelligent systems, and research engineering by Nischala G. S.",
  robots: { index: true, follow: true },
  openGraph: { type: "website", title: "Nischala G. S. Engineering Platform", description: "Applied AI, intelligent systems, and research engineering by Nischala G. S." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = { "@context": "https://schema.org", "@type": "Person", name: "Nischala G. S.", jobTitle: "Artificial Intelligence & Machine Learning Student", alumniOf: { "@type": "CollegeOrUniversity", name: "BNM Institute of Technology" }, email: "nischalamasri@gmail.com" };
  return <html lang="en" className="scroll-smooth"><body className="bg-canvas font-sans text-ink antialiased"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><AnalyticsTracker /><SiteMotion /><SiteHeader />{children}<SiteFooter /></body></html>;
}
