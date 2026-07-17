import { z } from "zod";

const clean = (max:number) => z.string().trim().max(max);
export const enquirySchema = z.object({
  service: z.enum(["Website Development","Performance Marketing","Social Media and Creator Growth","Complete Growth System","Not Sure Yet"]),
  stage: z.enum(["Starting from scratch","Existing system needs improvement","Ready to launch","Already running and need growth","Need expert direction"]),
  name: clean(100).min(2), email: z.string().trim().email().max(180), phone: clean(40).optional().default(""), company: clean(120).optional().default(""),
  website: z.union([z.literal(""),z.string().trim().url().max(500)]).optional().default(""), goal: clean(300).min(3), message: clean(4000).min(20),
  budget: clean(100).min(1), adBudget: clean(100).optional().default(""), timeline: clean(100).min(1), address: clean(200).optional().default(""),
  turnstileToken: clean(2048).optional().default(""), landingPage: clean(1000).optional().default(""), referralSource: clean(1000).optional().default(""),
  utmSource: clean(200).optional().default(""), utmMedium: clean(200).optional().default(""), utmCampaign: clean(200).optional().default(""), loadedAt: z.number().int().positive(),
});
export type Enquiry = z.infer<typeof enquirySchema>;

