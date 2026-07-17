import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/app/content/site";
import TrackView from "@/app/components/analytics/TrackView";
import TrackedExternalLink from "@/app/components/analytics/TrackedExternalLink";

export function generateStaticParams(){return projects.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const project=projects.find(item=>item.slug===slug);if(!project)return{};return{title:`${project.name} Case Study`,description:project.solution,alternates:{canonical:`/work/${slug}`}};}
export default async function CaseStudy({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const project=projects.find(item=>item.slug===slug);if(!project)notFound();
  const breadcrumb={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Work",item:"https://harshdeepsingh.io/work"},{"@type":"ListItem",position:2,name:project.name,item:`https://harshdeepsingh.io/work/${project.slug}`}]};
  return <main className="inner-page case-study"><TrackView project={project.slug}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumb).replace(/</g,"\\u003c")}}/><header className="case-hero"><div><span className="eyebrow">{project.category} / {project.relationshipType} / {project.status}</span><h1>{project.name}</h1><p>{project.services.join(" · ")}</p></div><div className="case-image"><Image src={project.image} alt={`${project.name} project identity`} fill priority sizes="(max-width: 800px) 100vw, 50vw"/></div></header><section className="case-details"><article><span>01 / Challenge</span><h2>The business context</h2><p>{project.challenge}</p></article><article><span>02 / Solution</span><h2>The connected response</h2><p>{project.solution}</p></article><article><span>03 / Delivery</span><h2>Services & technology</h2><ul>{[...project.services,...project.technology].map(item=><li key={item}>{item}</li>)}</ul></article>{project.result&&project.metricsVerified&&<article><span>04 / Verified result</span><h2>Outcome</h2><p>{project.result}</p></article>}</section>{project.projectUrl&&<TrackedExternalLink href={project.projectUrl} project={project.slug} className="button text-button">Visit project ↗</TrackedExternalLink>}<aside className="case-cta"><h2>Have a similar challenge?</h2><Link href={`/contact?project=${project.slug}`} className="button primary">Start a project ↗</Link></aside></main>;
}
