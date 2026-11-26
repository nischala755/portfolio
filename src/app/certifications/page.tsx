import { CertificationCarousel } from "@/components/certification-carousel";
import { PageHeading } from "@/components/page-heading";
import { certifications } from "@/lib/content";

export const metadata = { title: "Certifications | Nischala G. S.", description: "Selected technical certifications held by Nischala G. S." };

export default function CertificationsPage() {
  return <main className="mx-auto max-w-6xl px-6 py-16 lg:px-8"><PageHeading eyebrow="Certifications" title="Focused learning, applied across the stack." /><p className="mt-5 max-w-2xl leading-7 text-muted">Selected credentials and coursework that complement hands-on work in AI, cloud, software engineering, data, security, and infrastructure.</p><CertificationCarousel /><details className="group mt-12 border-y border-line py-6"><summary className="cursor-pointer list-none text-lg font-medium text-accent marker:hidden">View complete learning record <span className="ml-2 inline-block transition-transform group-open:rotate-45">+</span></summary><ol className="mt-7 grid gap-x-10 gap-y-3 sm:grid-cols-2">{certifications.map((credential, index) => <li key={credential} className="border-b border-line py-3 text-sm leading-6"><span className="mr-3 text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>{credential}</li>)}</ol></details></main>;
}
