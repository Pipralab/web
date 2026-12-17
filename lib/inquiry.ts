import { SERVICES } from "./logo.ts";

export const CONTACT_EMAIL = "info@pipralab.com";
export const BUDGETS = ["< $10k", "$10k – $30k", "$30k – $80k", "$80k +", "Not sure yet"] as const;
const NAMES: readonly string[] = SERVICES.map((s) => s.name);

export type Inquiry = { name: string; email: string; company: string; services: string[]; budget: string; message: string };

/** Validate untrusted input. Returns the clean inquiry or field errors. */
export function validate(raw: unknown): { ok: true; data: Inquiry } | { ok: false; errors: Record<string, string> } {
  const b = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const str = (k: string, max: number) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, max) : "");
  const errors: Record<string, string> = {};
  if (str("website", 200)) errors.form = "Rejected."; // honeypot: humans never see this field

  const data: Inquiry = {
    name: str("name", 120),
    email: str("email", 200),
    company: str("company", 160),
    services: Array.isArray(b.services) ? b.services.filter((s): s is string => typeof s === "string" && NAMES.includes(s)) : [],
    budget: BUDGETS.includes(b.budget as (typeof BUDGETS)[number]) ? (b.budget as string) : "",
    message: str("message", 4000),
  };
  if (!data.name) errors.name = "Tell us who you are.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.email = "We need an email we can reply to.";
  if (data.message.length < 20) errors.message = "A few sentences about the project, please (20+ characters).";
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
