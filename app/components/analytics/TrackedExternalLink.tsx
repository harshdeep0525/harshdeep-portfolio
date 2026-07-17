"use client";
import type { ReactNode } from "react";
import { track } from "@/app/lib/analytics";
export default function TrackedExternalLink({href,project,children,className}:{href:string;project:string;children:ReactNode;className?:string}){return <a href={href} target="_blank" rel="noreferrer" className={className} onClick={()=>track("external_project_opened",{project})}>{children}</a>;}
