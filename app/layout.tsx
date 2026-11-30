import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import SiteNav from "@/components/site/SiteNav";
import "./globals.css";
import { AudienceProvider } from "@/components/AudienceProvider";
import { ConsentProvider } from "@/components/ConsentProvider";
import ConsentGate from "@/components/ConsentGate";
import Analytics from "@/components/Analytics";
import GoogleTagManager from "@/components/GoogleTagManager";

/*
  Typography: Outfit, the same family the OneRound app uses, so the site and the
  app read as one product. All three historic CSS variables point at it, so the
  inner pages that still reference --font-display / --font-mono pick it up
  without a rewrite.
*/
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const siteUrl = "https://oneround.au";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "OneRound",
    template: "%s · OneRound",
  },
  description:
    "Your round. Every day. On us. A new Roundie every 12 hours at Brisbane's best bars, pubs and clubs, plus member-only deals.",
  applicationName: "OneRound",
  keywords: [
    "OneRound",
    "Brisbane going out",
    "bars Brisbane",
    "venue deals",
    "things to do Brisbane",
  ],
  authors: [{ name: "ONEROUND PTY LTD" }],
  creator: "ONEROUND PTY LTD",
  publisher: "ONEROUND PTY LTD",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "OneRound",
    title: "OneRound",
    description:
      "Your round. Every day. On us. A new Roundie every 12 hours at Brisbane's best bars, pubs and clubs, plus member-only deals.",
    locale: "en_AU",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "OneRound",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OneRound",
    description:
      "Your round. Every day. On us. A new Roundie every 12 hours at Brisbane's best bars, pubs and clubs, plus member-only deals.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

/*
  Pre-paint audience-accent resolution. The audience lives in browser storage,
  which the server can't read — so AudienceProvider only learns the real value in
  an effect, i.e. after first paint. Without this, a returning "venue" visitor
  would see the blue accent repaint to navy after hydration.

  This runs synchronously during HTML parse, before the browser paints, resolves
  the audience (?view param, else localStorage) and stamps data-audience on
  <html>. globals.css keys --accent off it, so the first paint is already the
  right colour — no accent flash.

  It must be a plain inline <script>, not next/script: `beforeInteractive`
  explicitly does not block hydration and Next controls its placement, so it
  cannot guarantee execution before paint. Keep this tiny and dependency-free —
  it is parse-blocking, so every byte is on the critical path.

  The storage key is duplicated from AudienceProvider by necessity (this string
  ships to the browser before any module loads); keep the two in sync. (This does
  NOT fix the content swap — see AGENTS.md; it only prevents the accent flash.)
*/
const PRE_PAINT = `(function(){try{var d=document.documentElement;var v=null;try{v=new URLSearchParams(location.search).get("view")}catch(e){}var a=v==="venue"?"venue":v==="users"?"consumer":localStorage.getItem("oneround-audience");if(a==="venue"||a==="consumer")d.setAttribute("data-audience",a)}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-AU"
      className={`${outfit.variable} h-full antialiased`}
      // The script below mutates <html> before React hydrates, which React would
      // otherwise flag as a server/client attribute mismatch.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT }} />
      </head>
      <body className="min-h-full flex flex-col bg-white text-ink">
        {/* Skip link — first focusable element, visually hidden until focused,
            jumps keyboard users past the nav to the page's <main id="main-content">. */}
        <a
          href="#main-content"
          className="sr-only rounded-sm bg-navy px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>
        {/* ConsentProvider wraps everything that reads the tracking choice: the
            consent card and the analytics gate both live inside it. */}
        <ConsentProvider>
          <SiteNav />
          <AudienceProvider>{children}</AudienceProvider>
          {/* Bottom-right consent card; renders only on a genuine first visit. */}
          <ConsentGate />
          {/* GA4 + Meta Pixel. Renders nothing until consent is accepted, and
              nothing outside production or without IDs; see
              components/Analytics.tsx for the three guards and why paid ads
              depend on this staying live. */}
          <Analytics />
          {/* Google Tag Manager container GTM-KNJS4FTW, managed by the marketing
              agency. Gated on consent, production and a container ID exactly like
              Analytics above. Note the tags INSIDE the container are managed
              off-repo, so this line is not the full picture of what loads; see
              components/GoogleTagManager.tsx. */}
          <GoogleTagManager />
        </ConsentProvider>
      </body>
    </html>
  );
}
