"use client";

import { useState } from "react";
import { BUDGETS, CONTACT_EMAIL, validate } from "@/lib/inquiry";
import { SERVICES } from "@/lib/logo";

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = { ...Object.fromEntries(f), services: f.getAll("services") };
    const v = validate(body);
    if (!v.ok) return setErrors(v.errors);
    setErrors({});
    setState("sending");
    try {
      const r = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json();
      if (j.ok) return setState("sent");
      setErrors(j.errors ?? {});
      setState("failed");
    } catch {
      setState("failed");
    }
  }

  if (state === "sent")
    return (
      <div className="border-t-2 border-current pt-6" role="status">
        <p className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[0.95] font-semibold">
          Received. <em className="serif">A person will reply to you directly.</em>
        </p>
      </div>
    );

  const err = (k: string) => errors[k] && <span id={`${k}-err`} className="field-err">{errors[k]}</span>;

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <label className="field">
        <span>Your name</span>
        <input name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby="name-err" />
        {err("name")}
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby="email-err" />
        {err("email")}
      </label>
      <label className="field">
        <span>Company <i>(optional)</i></span>
        <input name="company" autoComplete="organization" />
      </label>
      <label className="field">
        <span>Budget <i>(optional)</i></span>
        <select name="budget" defaultValue="">
          <option value="">Choose a range</option>
          {BUDGETS.map((b) => <option key={b}>{b}</option>)}
        </select>
      </label>
      <fieldset className="sm:col-span-2">
        <legend className="label mb-3">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <label key={s.n} className="chip chip-check">
              <input type="checkbox" name="services" value={s.name} className="sr-only" />
              {s.name}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="field sm:col-span-2">
        <span>The project</span>
        <textarea name="message" rows={5} required aria-invalid={!!errors.message} aria-describedby="message-err" placeholder="What are you building, what's in the way, and when does it need to work?" />
        {err("message")}
      </label>
      {/* honeypot */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="sm:col-span-2 flex flex-wrap items-center gap-6">
        <button type="submit" className="btn-solid" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send the brief"} <span aria-hidden>→</span>
        </button>
        <a className="underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>or email {CONTACT_EMAIL}</a>
      </div>
      {(state === "failed" || errors.form) && (
        <p className="sm:col-span-2 field-err" role="alert">
          {errors.form ?? "Couldn’t send."} Please email <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>; nothing you typed has been lost.
        </p>
      )}
    </form>
  );
}
