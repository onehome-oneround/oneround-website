"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "./links";
import { track } from "./track";

const FIELDS = [
  { name: "venueName", label: "Venue name", type: "text", auto: "organization" },
  { name: "contactName", label: "Contact person", type: "text", auto: "name" },
  { name: "email", label: "Email", type: "email", auto: "email" },
  { name: "phone", label: "Phone", type: "tel", auto: "tel" },
] as const;

const input =
  "w-full rounded-2xl border border-[#D5DCE6] bg-white px-[18px] py-4 text-[17px] text-[#0A0A12] outline-none focus:border-[#0B5CC2] focus:ring-2 focus:ring-[#0B5CC2]/20";

export default function VenueApplyForm() {
  // When the form appeared, for the server's too-fast-to-be-human check.
  const [renderedAt] = useState(() => Date.now());
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setState("sending");
    setErrors({});
    try {
      const res = await fetch("/api/venue-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, renderedAt }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        setState("sent");
        track("venue_enquiry_submitted");
      } else if (res.status === 400 && body.errors) {
        setErrors(body.errors);
        setState("idle");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-[32px] bg-white p-9 text-[#0A0A12]" role="status">
        <p className="text-[28px] font-bold tracking-[-0.5px]">Thanks, we’ve got it.</p>
        <p className="mt-2 text-lg text-[#4A5160]">We’ll be in touch soon about getting your venue on OneRound.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 rounded-[32px] bg-white p-6 text-[#0A0A12] sm:grid-cols-2 md:p-9">
      {FIELDS.map((f) => (
        <label key={f.name} className="flex flex-col gap-2 font-medium">
          {f.label}
          <input name={f.name} type={f.type} autoComplete={f.auto} required className={input} aria-invalid={!!errors[f.name]} />
          {errors[f.name] && <span className="text-sm text-[#B42318]">{errors[f.name]}</span>}
        </label>
      ))}
      <label className="flex flex-col gap-2 font-medium sm:col-span-2">
        Anything else?
        <textarea name="about" rows={3} maxLength={500} className={input} />
      </label>
      {/* Honeypot: hidden from people, filled by bots. */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {state === "error" && (
        <p className="text-[#B42318] sm:col-span-2" role="alert">
          Something went wrong sending that. Please email {CONTACT_EMAIL} and we’ll get back to you.
        </p>
      )}
      <button type="submit" disabled={state === "sending"} className="rounded-full bg-[#0A0A12] py-[18px] text-lg font-semibold text-white disabled:opacity-60 sm:col-span-2">
        {state === "sending" ? "Sending…" : "Send"}
      </button>
      <p className="text-center text-sm text-[#5B6270] sm:col-span-2">
        By submitting, you agree to our <a href="/privacy" className="underline">Privacy Policy</a>.
      </p>
    </form>
  );
}
