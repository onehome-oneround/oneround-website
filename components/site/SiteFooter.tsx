import Link from "next/link";
import { Wordmark } from "./SiteNav";
import { ABN, INSTAGRAM_URL, TIKTOK_URL, VENUE_PORTAL_LOGIN_URL } from "./links";

const COLUMNS = [
  {
    title: "The app",
    links: [
      { label: "How Roundies work", href: "/how-roundies-work" },
      { label: "How Deals work", href: "/how-deals-work" },
      { label: "How Social works", href: "/how-social-works" },
      { label: "About us", href: "/about" },
    ],
  },
  {
    title: "Venues",
    links: [
      { label: "OneRound for venues", href: "/venues" },
      { label: "Partner with us", href: "/venues#apply" },
      { label: "Venue login", href: VENUE_PORTAL_LOGIN_URL },
      { label: "Venue terms", href: "/venue-terms" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Bar Tab Giveaway terms", href: "/bar-tab-giveaway-terms" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#020031] pb-28 pt-16 text-white md:pb-9 md:pt-[72px]">
      <div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-12 px-5 md:px-8">
        <div className="min-w-0 flex-[1_1_260px]">
          <Link href="/" aria-label="OneRound home">
            <Wordmark light />
          </Link>
          <div className="mt-5 flex gap-2.5">
            <a href={INSTAGRAM_URL} aria-label="OneRound on Instagram" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-white">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
            </a>
            <a href={TIKTOK_URL} aria-label="OneRound on TikTok" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-white">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M14 3v11a4 4 0 1 1-4-4" /><path d="M14 3c.5 3 2.5 5 5 5" /></svg>
            </a>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-14 gap-y-10">
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <p className="mb-3.5 font-semibold text-white">{c.title}</p>
              <ul className="flex flex-col gap-2.5">
                {c.links.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith("http") ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-[#A9B1D6] hover:text-white">{l.label}</a>
                    ) : (
                      <Link href={l.href} className="text-[#A9B1D6] hover:text-white">{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-[1440px] flex-wrap justify-between gap-x-6 gap-y-2.5 border-t border-white/10 px-5 pt-5 text-sm text-[#8C93BD] md:px-8">
        <span>© 2026 ONEROUND PTY LTD · ABN {ABN}</span>
        <span>18+ only · Please drink responsibly</span>
      </div>
    </footer>
  );
}
