import { describe, expect, it } from "vitest";
import { projectArchitectures } from "./project-architectures";
import { projects, recommendations, research } from "./content";

describe("portfolio content", () => {
  it("lists the five supplied publications without duplicates", () => {
    expect(research).toHaveLength(5);
    expect(new Set(research.map((item) => item.title)).size).toBe(research.length);
    expect(research[0].title).toBe("ACET: Supervised Marginal Compute Value for Adaptive Transformer Routing");
  });

  it("keeps every project detail connected to an architecture", () => {
    expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length);
    for (const project of projects) expect(projectArchitectures[project.slug]?.length).toBeGreaterThan(0);
  });

  it("includes the newly supplied endorsements", () => {
    expect(recommendations.find((item) => item.name === "Saravanaprabhu SR")?.quote).toContain("fully functional working prototype");
    expect(recommendations.find((item) => item.name === "Varshini Srinivas")?.quote).toContain("great.. We teamed up for SIH");
  });
});
