"use client";

import Link from "next/link";
import { useState } from "react";
import GetAppLink from "./GetAppLink";

type Side = "members" | "venues";

const LINKS: Record<Side, { label: string; href: string }[]> = {
  members: [
    { label: "How it works", href: "/#how" },
    { label: "Venues", href: "/#venues" },
    { label: "FAQ", href: "/#faq" },
  ],
  venues: [
    { label: "How it works", href: "/venues#how" },
    { label: "Dashboard", href: "/venues#dashboard" },
    { label: "FAQ", href: "/venues#faq" },
  ],
};

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={`text-[27px] font-bold tracking-[-0.5px] ${light ? "text-white" : "text-[#020031]"}`}>
      One<span className="text-[#1E88F3]">Round</span>
    </span>
  );
}

function Toggle({ side }: { side: Side }) {
  const item = "rounded-full px-4 py-2.5 font-medium transition-colors";
  const on = `${item} bg-[#020031] text-white hover:text-white`;
  const off = `${item} text-[#3B4250] hover:text-[#020031]`;
  return (
    <div className="flex rounded-full bg-[#EDF2F9] p-1" role="group" aria-label="Choose who the site is for">
      <Link href="/" className={side === "members" ? on : off} aria-current={side === "members" ? "page" : undefined}>
        Members
      </Link>
      <Link href="/venues" className={side === "venues" ? on : off} aria-current={side === "venues" ? "page" : undefined}>
        Venues
      </Link>
    </div>
  );
}

export default function SiteNav({ side = "members" }: { side?: Side }) {
  const [open, setOpen] = useState(false);
  const cta =
    side === "members" ? (
      <GetAppLink placement="nav" className="rounded-full bg-[#0A0A12] px-5 py-3 font-semibold text-white hover:text-white">
        Get the app
      </GetAppLink>
    ) : (
      <Link href="/venues#apply" className="rounded-full bg-[#0A0A12] px-5 py-3 font-semibold text-white hover:text-white">
        Partner with us
      </Link>
    );

  return (
    <header className="relative z-40">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-4 md:px-8 md:py-5">
        <Link href={side === "venues" ? "/venues" : "/"} aria-label="OneRound home">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {LINKS[side].map((l) => (
            <a key={l.href} href={l.href} className="px-3.5 py-2.5 font-medium text-[#3B4250] hover:text-[#020031]">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2.5 md:flex">
          <Toggle side={side} />
          {cta}
        </div>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EDF2F9] md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0A0A12" strokeWidth="2" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full border-t border-[#E8ECF3] bg-white px-5 pb-6 pt-4 shadow-[0_20px_40px_rgba(2,0,49,0.12)] md:hidden">
          <Toggle side={side} />
          <nav aria-label="Mobile" className="mt-4 flex flex-col">
            {LINKS[side].map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-[#EEF1F6] py-3.5 text-lg font-semibold text-[#0A0A12]">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-5">{cta}</div>
        </div>
      )}
    </header>
  );
}
