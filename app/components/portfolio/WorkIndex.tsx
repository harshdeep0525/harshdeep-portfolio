"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/app/content/site";
import { track } from "@/app/lib/analytics";
const filters=["All","Website Development","Performance Marketing","Creator Growth","Connected Growth"] as const;
export default function WorkIndex(){const [filter,setFilter]=useState<(typeof filters)[number]>("All");const visible=filter==="All"?projects:projects.filter(project=>project.category===filter);return <><div className="work-filters" role="group" aria-label="Filter projects">{filters.map(item=><button key={item} type="button" aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item}</button>)}</div><section className="work-index" aria-label="Project index">{visible.map((project,index)=><article key={project.slug}><Link href={`/work/${project.slug}`} onClick={()=>track("project_opened",{project:project.slug})}><div className="work-index-image"><Image src={project.image} alt={`${project.name} project identity`} fill sizes="(max-width: 800px) 100vw, 45vw" /></div><div><span>0{index+1} / {project.category} / {project.status}</span><h2>{project.name}</h2><p>{project.challenge}</p><b>View case study ↗</b></div></Link></article>)}</section></>;}
