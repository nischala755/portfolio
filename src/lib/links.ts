export const profileLinks = {
  resume: "/resume/Nischala-GS-Resume-SWE.pdf",
  email: "mailto:nischalamasri@gmail.com",
  linkedin: "https://www.linkedin.com/in/nischalags",
  github: "https://github.com/nischala755",
} as const;

// Add only URLs the portfolio owner has verified.
export const verifiedDeployments: ReadonlyArray<{ name: string; url: string }> = [];
