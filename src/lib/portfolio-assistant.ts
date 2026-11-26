import { achievements, experiences, projects, research, skillGroups } from "@/lib/content";

const projectByName = (query: string) => projects.find((project) => `${project.title} ${project.slug}`.toLowerCase().includes(query));

export function answerPortfolio(question: string): string {
  const query = question.toLowerCase().trim();
  if (!query) return "Ask about projects, experience, research, skills, or achievements. I answer from the information on this site.";
  const matchedProject = projects.find((project) => query.includes(project.title.toLowerCase()) || query.includes(project.slug));
  if (matchedProject) return `${matchedProject.title}: ${matchedProject.summary} ${matchedProject.metric ? `${matchedProject.metric}. ` : ""}Verified technologies: ${matchedProject.stack.join(", ")}.`;
  if (/(project|build|system|backend)/.test(query)) return `Verified projects include ${projects.map((project) => project.title).join(", ")}. Ask for a project by name to see its documented scope.`;
  if (/(research|publication|paper)/.test(query)) return `Published research listed in the portfolio: ${research.map((item) => `${item.title} (${item.year})`).join("; ")}.`;
  if (/(skill|technology|stack|tech)/.test(query)) return `The technical inventory covers ${skillGroups.map(([group, skills]) => `${group}: ${skills.join(", ")}`).join(" · ")}.`;
  if (/(experience|intern|infoblox|infrrd|drdo|salesforce|matrix|pwc|medical)/.test(query)) return `Experience includes ${experiences.map((item) => `${item.role} at ${item.organisation} (${item.dates})`).join("; ")}.`;
  if (/(hackathon|award|achievement|leadership|patent)/.test(query)) return `Verified achievements include ${achievements.slice(0, 6).join("; ")}.`;
  return "I don’t have that information here. Try asking about NEXUS, QNeuroGen, experience, research, skills, or achievements.";
}

export { projectByName };
