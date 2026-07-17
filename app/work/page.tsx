import type { Metadata } from "next";
import WorkIndex from "@/app/components/portfolio/WorkIndex";

export const metadata: Metadata = { title: "Selected Work", description: "Selected website, experience and performance marketing work by Harshdeep Singh.", alternates: { canonical: "/work" } };
export default function WorkPage() { return <main className="inner-page"><header className="page-hero"><span className="eyebrow">Selected work / 2026</span><h1>Digital Experiences Built Around <em>Business Goals.</em></h1><p>Client, employment, consulting and personal work are labelled accurately. Results appear only when verified.</p></header><WorkIndex /></main>; }
