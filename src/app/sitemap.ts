import type { MetadataRoute } from "next";
import { projects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap { const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"; return ["", "/about", "/projects", "/experience", "/research", "/achievements", "/certifications", "/skills", "/writing", "/assistant", "/endorsements", "/recruiter"].map((path) => ({ url: `${base}${path}`, lastModified: new Date() })).concat(projects.map((project) => ({ url: `${base}/projects/${project.slug}`, lastModified: new Date() }))); }
