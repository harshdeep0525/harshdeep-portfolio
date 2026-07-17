import { NextResponse } from "next/server";
import { enquirySchema } from "@/app/lib/leads/schema";
import { checkRateLimit } from "@/app/lib/leads/rate-limit";
import { getLeadDatabase } from "@/app/lib/leads/supabase";
import { sendLeadEmails } from "@/app/lib/leads/email";

async function digest(value:string){const bytes=new TextEncoder().encode(value);const hash=await crypto.subtle.digest("SHA-256",bytes);return Array.from(new Uint8Array(hash)).map(byte=>byte.toString(16).padStart(2,"0")).join("");}
async function verifyTurnstile(token:string,ip:string){const secret=process.env.TURNSTILE_SECRET_KEY;if(!secret)return true;if(!token)return false;const body=new FormData();body.set("secret",secret);body.set("response",token);if(ip)body.set("remoteip",ip);const response=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",body,cache:"no-store"});if(!response.ok)return false;const result=await response.json() as {success?:boolean};return result.success===true;}

export async function POST(request:Request){
  const ip=(request.headers.get("x-forwarded-for")||request.headers.get("x-real-ip")||"unknown").split(",")[0].trim();
  if(!checkRateLimit(ip))return NextResponse.json({message:"Too many attempts. Please wait before trying again."},{status:429});
  try{
    const raw=await request.json() as Record<string,unknown>;
    if(typeof raw.address==="string"&&raw.address.trim())return NextResponse.json({message:"Your project brief has been received."});
    const parsed=enquirySchema.safeParse(raw);
    if(!parsed.success)return NextResponse.json({message:"Please review the highlighted project details and try again."},{status:400});
    const lead=parsed.data;
    if(Date.now()-lead.loadedAt<1500||Date.now()-lead.loadedAt>24*60*60*1000)return NextResponse.json({message:"Please refresh the page and review your brief."},{status:400});
    if(!await verifyTurnstile(lead.turnstileToken,ip))return NextResponse.json({message:"Spam verification failed. Please retry the challenge."},{status:400});
    const database=getLeadDatabase();
    if(!database)return NextResponse.json({message:"Secure lead storage is not configured. Please use WhatsApp or email for now."},{status:503});
    const submittedAt=new Date().toISOString();
    const submissionHash=await digest(`${lead.email.toLowerCase()}|${lead.service}|${lead.message.toLowerCase()}`);
    const ipHash=await digest(`${ip}|${process.env.LEAD_HASH_SALT||"lead"}`);
    const rateWindow=new Date(Date.now()-10*60*1000).toISOString();
    const {count:recentCount,error:rateError}=await database.from("leads").select("id",{count:"exact",head:true}).eq("ip_hash",ipHash).gte("created_at",rateWindow);
    if(rateError)return NextResponse.json({message:"Lead protection is temporarily unavailable. Please retry shortly."},{status:503});
    if((recentCount||0)>=5)return NextResponse.json({message:"Too many recent enquiries. Please wait before trying again."},{status:429});
    const {data,error}=await database.from("leads").insert({submission_hash:submissionHash,name:lead.name,email:lead.email,phone:lead.phone,company:lead.company,service:lead.service,current_stage:lead.stage,budget:lead.budget,ad_budget:lead.adBudget,timeline:lead.timeline,website:lead.website,business_goal:lead.goal,message:lead.message,landing_page:lead.landingPage,referral_source:lead.referralSource,utm_source:lead.utmSource,utm_medium:lead.utmMedium,utm_campaign:lead.utmCampaign,ip_hash:ipHash,email_status:"pending",submitted_at:submittedAt}).select("id").single();
    if(error){if(error.code==="23505")return NextResponse.json({message:"This brief is already safely recorded."});return NextResponse.json({message:"Your brief could not be saved safely. Please retry or use WhatsApp."},{status:503});}
    try{const email=await sendLeadEmails(lead,submittedAt);await database.from("leads").update({email_status:"sent",notification_id:email.notificationId,confirmation_sent:email.confirmationSent}).eq("id",data.id);return NextResponse.json({message:"Your brief is safely recorded and confirmation is on its way."});}
    catch{await database.from("leads").update({email_status:"failed"}).eq("id",data.id);return NextResponse.json({message:"Your brief is safely recorded. Email delivery is delayed, but your enquiry has not been lost."},{status:202});}
  }catch{return NextResponse.json({message:"The brief could not be processed safely. Please retry."},{status:500});}
}
