"use client";
import { contactEmail, whatsappUrl } from "@/app/content/site";
import { track } from "@/app/lib/analytics";
export default function ContactActions(){return <div className="contact-actions"><a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={()=>track("whatsapp_click")}>Chat on WhatsApp ↗</a><a href={`mailto:${contactEmail}`} onClick={()=>track("email_click")}>Email Harshdeep ↗</a>{process.env.NEXT_PUBLIC_CALENDAR_URL&&<a href={process.env.NEXT_PUBLIC_CALENDAR_URL} target="_blank" rel="noreferrer" onClick={()=>track("strategy_call_click")}>Book a strategy call ↗</a>}</div>;}
