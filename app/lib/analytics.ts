export type ConversionEvent = "hero_cta_click" | "view_work_click" | "website_cta_click" | "marketing_cta_click" | "creator_growth_cta_click" | "project_opened" | "case_study_viewed" | "external_project_opened" | "whatsapp_click" | "email_click" | "strategy_call_click" | "form_started" | "form_step_completed" | "form_abandoned" | "form_submitted" | "form_submission_failed";

export function track(event: ConversionEvent, parameters: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const analyticsWindow = window as Window & { gtag?: (...args: unknown[]) => void };
  analyticsWindow.gtag?.("event", event, parameters);
}
