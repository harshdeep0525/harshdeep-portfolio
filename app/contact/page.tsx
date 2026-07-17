import type { Metadata } from "next";
import ProjectForm from "@/app/components/forms/ProjectForm";
import { contactEmail } from "@/app/content/site";
import ContactActions from "@/app/components/forms/ContactActions";
export const metadata: Metadata = { title: "Start a Project", description: "Tell Harshdeep Singh about your website, performance marketing or connected growth project.", alternates: { canonical: "/contact" } };
export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) { const { service = "" } = await searchParams; return <main className="inner-page contact-page"><header className="page-hero"><span className="eyebrow">Build your growth system</span><h1>Let’s Build Your <em>Next Growth System.</em></h1><p>Tell me what you’re building, where you’re stuck and what meaningful growth looks like for your business.</p><a href={`mailto:${contactEmail}`}>{contactEmail}</a></header><ProjectForm defaultService={service} /><ContactActions /></main>; }
