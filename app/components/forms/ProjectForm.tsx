"use client";

import Script from "next/script";
import { FormEvent, useEffect, useRef, useState, type InputHTMLAttributes } from "react";
import { track } from "@/app/lib/analytics";

const services = ["Website Development", "Performance Marketing", "Social Media and Creator Growth", "Complete Growth System", "Not Sure Yet"];
const stages = ["Starting from scratch", "Existing system needs improvement", "Ready to launch", "Already running and need growth", "Need expert direction"];
const budgets = ["Under ₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "₹1,00,000+", "Not sure yet"];
const timelines = ["Immediately", "Within 2–4 weeks", "Within 1–2 months", "Flexible", "Just exploring"];
type Brief = { service:string; stage:string; name:string; email:string; phone:string; company:string; website:string; goal:string; message:string; budget:string; adBudget:string; timeline:string };
const initialBrief: Brief = { service:"",stage:"",name:"",email:"",phone:"",company:"",website:"",goal:"",message:"",budget:"",adBudget:"",timeline:"" };
type Status = { state:"idle"|"loading"|"success"|"error"; message:string };

export default function ProjectForm({ compact = false, defaultService = "" }: { compact?: boolean; defaultService?: string }) {
  const [step,setStep] = useState(0);
  const [brief,setBrief] = useState<Brief>(() => ({ ...initialBrief, service: normaliseService(defaultService) }));
  const [error,setError] = useState("");
  const [status,setStatus] = useState<Status>({ state:"idle",message:"" });
  const started = useRef(false), submitted = useRef(false), loadedAt = useRef(0);
  const currentStep = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => { loadedAt.current=Date.now(); return () => { if (started.current && !submitted.current) track("form_abandoned",{ step:String(currentStep.current+1) }); }; }, []);
  useEffect(() => { currentStep.current=step; }, [step]);
  function update(key:keyof Brief,value:string){ setBrief(current=>({ ...current,[key]:value })); }
  function begin(){ if(!started.current){started.current=true;track("form_started");} }
  function validate(current:number){
    if(current===0&&!brief.service)return "Choose the service you need.";
    if(current===1&&!brief.stage)return "Choose your current stage.";
    if(current===2){if(brief.name.trim().length<2)return "Enter your name.";if(!/^\S+@\S+\.\S+$/.test(brief.email))return "Enter a valid email address.";if(brief.goal.trim().length<3)return "Tell me your main business goal.";if(brief.message.trim().length<20)return "Add at least 20 characters about the project.";}
    if(current===3&&(!brief.budget||!brief.timeline))return "Choose a budget and timeline.";
    return "";
  }
  function next(){const message=validate(step);if(message){setError(message);return;}track("form_step_completed",{step:String(step+1),service:brief.service});setError("");setStep(value=>Math.min(4,value+1));}
  async function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();if(step<4){next();return;}setStatus({state:"loading",message:"Saving your project brief…"});const formData=new FormData(event.currentTarget);const params=new URLSearchParams(window.location.search);const payload={...brief,address:String(formData.get("address")||""),loadedAt:loadedAt.current,turnstileToken:String(formData.get("cf-turnstile-response")||""),landingPage:window.location.href,referralSource:document.referrer,utmSource:params.get("utm_source")||"",utmMedium:params.get("utm_medium")||"",utmCampaign:params.get("utm_campaign")||""};try{const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const result=await response.json() as {message?:string};if(!response.ok)throw new Error(result.message||"Unable to save your brief.");submitted.current=true;setStatus({state:"success",message:result.message||"Your project brief has been received."});track("form_submitted",{service:brief.service});}catch(reason){setStatus({state:"error",message:reason instanceof Error?reason.message:"Your brief could not be submitted."});track("form_submission_failed",{service:brief.service});}}
  if(status.state==="success")return <div className="form-success" role="status"><span>Brief received</span><h3>Thank you, {brief.name}.</h3><p>{status.message}</p><p>I’ll review the details personally. You can continue the conversation through WhatsApp whenever useful.</p></div>;
  return <form ref={formRef} className={`project-form guided-form ${compact?"compact":""}`} onSubmit={submit} onFocus={begin} noValidate>
    <div className="form-progress" aria-label={`Step ${step+1} of 5`}><span>0{step+1} / 05</span><div><i style={{width:`${(step+1)*20}%`}} /></div></div>
    {step===0&&<fieldset><legend>What do you need help with?</legend><ChoiceGrid name="service" options={services} value={brief.service} onChange={value=>update("service",value)} /></fieldset>}
    {step===1&&<fieldset><legend>What stage are you currently at?</legend><ChoiceGrid name="stage" options={stages} value={brief.stage} onChange={value=>update("stage",value)} /></fieldset>}
    {step===2&&<fieldset><legend>Tell me about the project.</legend><div className="field-grid"><Field label="Name" value={brief.name} onChange={value=>update("name",value)} autoComplete="name" required/><Field label="Email" value={brief.email} onChange={value=>update("email",value)} type="email" autoComplete="email" required/><Field label="Phone / WhatsApp" value={brief.phone} onChange={value=>update("phone",value)} type="tel" autoComplete="tel"/><Field label="Business / brand" value={brief.company} onChange={value=>update("company",value)} autoComplete="organization"/><Field label="Website / social profile" value={brief.website} onChange={value=>update("website",value)} type="url" placeholder="https://"/><Field label="Main business goal" value={brief.goal} onChange={value=>update("goal",value)} required/></div><label className="full-field"><span>Short project description</span><textarea value={brief.message} onChange={event=>update("message",event.target.value)} rows={4} required placeholder="What is the challenge, and what would meaningful growth look like?"/></label></fieldset>}
    {step===3&&<fieldset><legend>Budget and timeline.</legend><label className="select-field"><span>{brief.service.includes("Marketing")||brief.service.includes("Growth System")?"Monthly service budget":"Website project budget"}</span><select value={brief.budget} onChange={event=>update("budget",event.target.value)}><option value="">Select a range</option>{budgets.map(item=><option key={item}>{item}</option>)}</select></label>{(brief.service.includes("Marketing")||brief.service.includes("Growth System"))&&<Field label="Monthly ad budget (optional)" value={brief.adBudget} onChange={value=>update("adBudget",value)} placeholder="e.g. ₹50,000 or not sure"/>}<span className="choice-label">Preferred timeline</span><ChoiceGrid name="timeline" options={timelines} value={brief.timeline} onChange={value=>update("timeline",value)} /></fieldset>}
    {step===4&&<fieldset><legend>Review your growth brief.</legend><dl className="brief-review"><Review label="Service" value={brief.service}/><Review label="Current stage" value={brief.stage}/><Review label="Contact" value={`${brief.name} · ${brief.email}`}/><Review label="Business goal" value={brief.goal}/><Review label="Budget" value={brief.budget}/><Review label="Timeline" value={brief.timeline}/><Review label="Project" value={brief.message}/></dl>{process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY&&<><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload"/><div className="cf-turnstile" data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} data-theme="dark" /></>}</fieldset>}
    <label className="honeypot" aria-hidden="true">Leave empty<input name="address" tabIndex={-1} autoComplete="off"/></label><p className="step-error" role="alert">{error}</p><div className="form-footer">{step>0&&<button type="button" className="button back-button" onClick={()=>{setError("");setStep(value=>value-1);}}>← Back</button>}<button type={step===4?"submit":"button"} className="button primary" onClick={step===4?undefined:next} disabled={status.state==="loading"}>{step===4?(status.state==="loading"?"Saving brief…":"Send project brief"):"Continue"}<span aria-hidden="true">↗</span></button><p className={`form-status ${status.state}`} aria-live="polite">{status.message}</p></div>
  </form>;
}

function normaliseService(value:string){const lower=value.toLowerCase();if(lower.includes("website"))return "Website Development";if(lower.includes("performance"))return "Performance Marketing";if(lower.includes("creator")||lower.includes("social"))return "Social Media and Creator Growth";if(lower.includes("both")||lower.includes("complete"))return "Complete Growth System";return "";}
function ChoiceGrid({name,options,value,onChange}:{name:string;options:readonly string[];value:string;onChange:(value:string)=>void}){return <div className="choice-grid">{options.map(option=><label key={option}><input type="radio" name={name} value={option} checked={value===option} onChange={()=>onChange(option)}/><span>{option}</span></label>)}</div>;}
function Field({label,value,onChange,type="text",...props}:{label:string;value:string;onChange:(value:string)=>void}&Omit<InputHTMLAttributes<HTMLInputElement>,"value"|"onChange">){return <label><span>{label}</span><input {...props} type={type} value={value} onChange={event=>onChange(event.target.value)}/></label>;}
function Review({label,value}:{label:string;value:string}){return <div><dt>{label}</dt><dd>{value||"Not provided"}</dd></div>;}
