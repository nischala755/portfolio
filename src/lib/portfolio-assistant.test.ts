import { describe, expect, it } from "vitest";
import { answerPortfolio } from "./portfolio-assistant";

describe("portfolio assistant", () => {
  it("returns verified QNeuroGen facts", () => { expect(answerPortfolio("Tell me about QNeuroGen")).toContain("89.2% accuracy"); });
  it("does not invent unsupported answers", () => { expect(answerPortfolio("What is the weather today?")).toContain("I don’t have that information here."); });
});
