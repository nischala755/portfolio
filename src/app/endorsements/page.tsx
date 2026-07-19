import { MessageSquareHeart } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { EndorsementCarousel } from "./endorsement-carousel";

export default function EndorsementsPage() {
  return <main className="mx-auto max-w-6xl px-6 py-16 lg:px-8"><PageHeading eyebrow="Endorsements" title="The people behind the work." /><div className="mt-5 flex max-w-3xl items-start gap-3 text-muted"><MessageSquareHeart size={19} className="mt-1 shrink-0 text-accent" /><p className="leading-7">A reading room for feedback from teachers and collaborators. Every recommendation is preserved verbatim; select a name, use the controls, or let the collection move at its own pace.</p></div><EndorsementCarousel /></main>;
}
