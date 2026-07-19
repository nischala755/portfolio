import { achievements, experiences, projects, recommendations, research, skillGroups } from "@/lib/content";

export type SearchRecord = { title: string; summary: string; href: string; category: string; keywords: string };

export const searchRecords: SearchRecord[] = [
  ...projects.map((project) => ({ title: project.title, summary: project.summary, href: `/projects/${project.slug}`, category: "Project", keywords: `${project.category} ${project.stack.join(" ")} ${project.details.join(" ")}` })),
  ...experiences.map((experience) => ({ title: `${experience.role} · ${experience.organisation}`, summary: experience.highlights[0], href: "/experience", category: "Experience", keywords: experience.highlights.join(" ") })),
  ...research.map((item) => ({ title: item.title, summary: item.venue, href: "/research", category: "Research", keywords: `${item.title} ${item.venue}` })),
  ...skillGroups.flatMap(([group, skills]) => skills.map((skill) => ({ title: skill, summary: `${group} skill`, href: "/skills", category: "Skill", keywords: `${group} ${skill}` }))),
  ...achievements.map((achievement) => ({ title: achievement, summary: "Achievement and leadership record", href: "/achievements", category: "Achievement", keywords: achievement })),
  ...recommendations.map((recommendation) => ({ title: `Recommendation — ${recommendation.name}`, summary: recommendation.quote, href: "/endorsements", category: "Endorsement", keywords: `${recommendation.role} ${recommendation.quote}` })),
];

export function searchPortfolio(query: string): SearchRecord[] {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return searchRecords.slice(0, 6);
  return searchRecords.filter((record) => terms.every((term) => `${record.title} ${record.summary} ${record.keywords}`.toLowerCase().includes(term))).slice(0, 8);
}
