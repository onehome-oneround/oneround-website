"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import GetAppLink from "./GetAppLink";
import { VENUE_PORTAL_LOGIN_URL } from "./links";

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
    <Image
      src={light ? "/oneround-logo-white.png" : "/oneround-logo-navy.png"}
      alt="OneRound"
      width={light ? 3953 : 3942}
      height={light ? 667 : 676}
      priority={!light}
      className="h-8 w-auto md:h-9"
    />
  );
}

/*
  Members / Venues switch. The nav lives in the root layout, so it stays mounted
  across the two pages and the highlight slides instead of the header redrawing.
  Both halves are fixed-width so nothing around them shifts.
*/
function Toggle({ side }: { side: Side }) {
  const item = "relative z-10 flex w-[100px] items-center justify-center rounded-full py-2.5 font-medium transition-colors duration-300";
  return (
    <div className="relative flex rounded-full bg-[#EDF2F9] p-1" role="group" aria-label="Choose who the site is for">
      <span
        aria-hidden="true"
        className="absolute left-1 top-1 h-[calc(100%-8px)] w-[100px] rounded-full bg-[#020031] transition-transform duration-300 ease-out"
        style={{ transform: side === "venues" ? "translateX(100px)" : "translateX(0)" }}
      />
      <Link href="/" scroll className={`${item} ${side === "members" ? "text-white hover:text-white" : "text-[#3B4250] hover:text-[#020031]"}`} aria-current={side === "members" ? "page" : undefined}>
        Members
      </Link>
      <Link href="/venues" scroll className={`${item} ${side === "venues" ? "text-white hover:text-white" : "text-[#3B4250] hover:text-[#020031]"}`} aria-current={side === "venues" ? "page" : undefined}>
        Venues
      </Link>
    </div>
  );
}

export default function SiteNav() {
  const pathname = usePathname() ?? "/";
  const side: Side = pathname.startsWith("/venues") ? "venues" : "members";
  const [open, setOpen] = useState(false);
  // Close the phone menu whenever the page changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  const cta =
    side === "members" ? (
      <GetAppLink placement="nav" className="inline-flex w-[164px] justify-center rounded-full bg-[#0A0A12] py-3 font-semibold text-white hover:text-white">
        Get the app
      </GetAppLink>
    ) : (
      <Link href="/venues#apply" className="inline-flex w-[164px] justify-center rounded-full bg-[#0A0A12] py-3 font-semibold text-white hover:text-white">
        Partner with us
      </Link>
    );

  return (
    <header className="sticky top-0 z-40 border-b border-[#EEF1F6] bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 md:px-8 md:py-5">
        <Link href={side === "venues" ? "/venues" : "/"} aria-label="OneRound home">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden w-[340px] items-center justify-center gap-1 lg:flex">
          {LINKS[side].map((l) => (
            <a key={l.href} href={l.href} className="px-3.5 py-2.5 font-medium text-[#3B4250] hover:text-[#020031]">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={VENUE_PORTAL_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden px-3 py-2.5 font-medium text-[#3B4250] hover:text-[#020031] xl:inline"
          >
            Venue login
          </a>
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
          <div className="mt-5 flex flex-wrap items-center gap-4">
            {cta}
            <a href={VENUE_PORTAL_LOGIN_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-[#3B4250]">
              Venue login
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
