import type { MetadataRoute } from "next";
import { projects } from "./content/site";
export default function sitemap(): MetadataRoute.Sitemap { const base = "https://harshdeepsingh.io"; return ["", "/work", "/services", "/website-development", "/performance-marketing", "/creator-growth", "/about", "/contact", "/privacy", "/terms", ...projects.map(project => `/work/${project.slug}`)].map(path => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: path === "" ? "monthly" : "yearly", priority: path === "" ? 1 : .7 })); }
