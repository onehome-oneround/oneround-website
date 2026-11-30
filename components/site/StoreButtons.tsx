"use client";

import { APP_STORE_URL, PLAY_STORE_URL } from "./links";
import { track } from "./track";

function Apple() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.9-3-.8c-1.6 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.8zM14.1 5.8c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z" />
    </svg>
  );
}
function Play() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 2.8v18.4c0 .4.4.6.7.4l15.6-9.2c.3-.2.3-.6 0-.8L4.7 2.4c-.3-.2-.7 0-.7.4z" />
    </svg>
  );
}

/* Both store buttons, for the download section and desktop visitors. */
export default function StoreButtons({ placement, tone = "dark" }: { placement: string; tone?: "dark" | "light" }) {
  const base =
    "inline-flex items-center gap-3 rounded-full px-6 py-4 text-[17px] font-semibold transition-transform hover:-translate-y-0.5";
  const cls =
    tone === "dark" ? `${base} bg-[#0A0A12] text-white hover:text-white` : `${base} bg-white text-[#0A0A12] hover:text-[#0A0A12]`;
  return (
    <div className="flex flex-wrap gap-3">
      <a href={APP_STORE_URL} className={cls} onClick={() => track("store_click", { store: "app_store", placement })}>
        <Apple /> App Store
      </a>
      <a href={PLAY_STORE_URL} className={cls} onClick={() => track("store_click", { store: "google_play", placement })}>
        <Play /> Google Play
      </a>
    </div>
  );
}
