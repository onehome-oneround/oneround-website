"use client";

/*
  Fire a conversion event to GA4 and the Meta Pixel. Both globals only exist once
  the visitor has accepted cookies (see components/Analytics.tsx), so before that
  this is a silent no-op: tracking stays behind the consent gate.
*/
type Gtag = (...args: unknown[]) => void;

export function track(event: string, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: Gtag; fbq?: Gtag };
  w.gtag?.("event", event, params);
  w.fbq?.("trackCustom", event, params);
}
