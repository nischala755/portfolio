import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(process.cwd(), "src");
const read = (path: string) => readFileSync(join(root, path), "utf8");

describe("public presentation", () => {
  it("keeps résumé navigation in the same tab", () => {
    for (const path of ["components/site-header.tsx", "components/site-footer.tsx", "app/page.tsx", "app/recruiter/page.tsx"]) {
      const source = read(path);
      expect(source).not.toMatch(/href=\{profileLinks\.resume\}[^>]*target="_blank"/);
    }
  });

  it("does not expose authoring placeholders", () => {
    for (const path of ["app/research/page.tsx", "components/project-readme-panel.tsx", "app/assistant/assistant-client.tsx"]) {
      expect(read(path)).not.toMatch(/link not supplied|supplied deployment|source-backed|source-bound/i);
    }
  });
});
