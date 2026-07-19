# Source coverage audit

Audit date: 2026-07-19. This audit compares the supplied Software Engineer résumé and LinkedIn export against the public website implementation.

## Inclusion status

| Source category | Public location | Status |
| --- | --- | --- |
| Professional summary, education, CGPA, and coursework | `/`, `/about`, `/skills` | Included |
| Resume technical skills | `/skills` | Included |
| NEXUS, UBID Mesh, Sahayak AI, LangChain contribution | `/projects` and detail routes | Included |
| MolGen, QNeuroGen, and ANPR | `/projects` and detail routes | Included |
| Salesforce Ventures, Matrix Maven, PwC, Medical Sensors India | `/experience` | Included |
| Research publication titles and venues | `/research` | Included |
| Certifications supplied in LinkedIn export | `/skills` | Included |
| Hackathon, patent, ICSC, VTU, Amazon ML Summer School, IEEE CIS and TechIT records | `/about` | Included |
| Eight books, podcast reach, LinkedIn and GitHub profiles | `/about` | Included |
| Volunteering and language proficiency | `/about` | Included |
| Project titles without sufficient detail for a case study | `/projects` | Included and labelled as title-only records |
| Recommendations from teachers and collaborators | `/endorsements` | Included as supplied text in a controlled carousel; third-party direct contact details omitted |

## Deliberately not published

- LinkedIn private analytics (profile views, post impressions, search appearances) are marked private in the source and are excluded.
- Third-party contact emails and credential IDs are excluded to avoid exposing other people’s data or unnecessary identifiers.
- Project screenshots, architecture diagrams, demo URLs, project-specific GitHub URLs, publication PDFs, and patent numbers are not in the supplied material. The site does not invent them.
- Resume and LinkedIn public profile URLs are known, but project-level links are not mapped without an explicit source reference.

## Source conflicts resolved

| Item | LinkedIn export | Software Engineer résumé | Website decision |
| --- | --- | --- | --- |
| Matrix Maven role/dates | AI Intern, Feb–Jun 2026 | Software Engineer Intern, Feb–May 2026 | Uses résumé (newer role-targeted document) |
| Top-10 finishes | 5 | 8 | Uses résumé total of 8 |
| Hackathon total | 50+ participations | Not stated | Keeps 50+ only on landing statistics; it does not conflict with wins/placements |

## Evidence policy

Every project page labels its source as `Resume` or `LinkedIn`. A claim not stated in either source is not added. When richer assets or primary publication links are provided, they can be attached to their corresponding existing record without changing the information architecture.
