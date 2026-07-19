import { CertificationCarousel } from "@/components/certification-carousel";
import { PageHeading } from "@/components/page-heading";

export const metadata = { title: "Certifications | Nischala G. S.", description: "Selected technical certifications held by Nischala G. S." };

export default function CertificationsPage() {
  return <main className="mx-auto max-w-6xl px-6 py-16 lg:px-8"><PageHeading eyebrow="Certifications" title="Focused learning, applied across the stack." /><p className="mt-5 max-w-2xl leading-7 text-muted">Selected credentials that complement hands-on work in AI, cloud, software engineering, data, security, and infrastructure.</p><CertificationCarousel /></main>;
}
