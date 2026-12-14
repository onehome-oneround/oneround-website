import { after, type NextRequest } from "next/server";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/components/site/links";
import {
  SLUG_MAX,
  SLUG_PATTERN,
  findGoLink,
  inAppBrowser,
  isBot,
  normaliseSlug,
  platformFromUserAgent,
  referrerHost,
  type Platform,
} from "@/lib/go-links";

/*
  Per-video tracking link: https://oneround.au/go/<slug>

  1. Looks the slug up in data/go-links.json.
  2. Redirects straight away: iPhone/iPad to the App Store, Android to Google
     Play, everything else to the members homepage download section.
  3. AFTER the redirect has been sent (Next's after()), records one
     "go_link_clicked" event in PostHog with the slug, format, venue, platform,
     utm_* params and the referring site's host name. The visitor never waits
     on PostHog, and a PostHog outage cannot break the link.

  Privacy: no cookies, no IP address, no user id. Every click gets a random
  one-off id and $process_person_profile=false, so PostHog never builds a
  person profile from it. Only coarse country/region from Vercel's edge headers
  are kept. This counts CLICKS, not installs: the App Store and Google Play do
  not tell a website who went on to install.

  Unknown slugs never error: they redirect exactly like known ones (store by
  platform, desktop to the download section) and are counted with known=false
  so typos in captions show up in PostHog. Slugs over 48 characters or with
  other characters are counted as "invalid".

  Uses OneRound's public PostHog project key (project 746191) by default;
  POSTHOG_PROJECT_API_KEY overrides it. Optional: POSTHOG_HOST (default https://us.i.posthog.com),
  APPLE_PROVIDER_TOKEN (adds App Store Connect campaign tokens).
*/

const POSTHOG_HOST = process.env.POSTHOG_HOST || "https://us.i.posthog.com";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export async function GET(request: NextRequest, ctx: RouteContext<"/go/[slug]">) {
  return handle(request, ctx, true);
}

/* Link checkers send HEAD: same redirect, never counted. */
export async function HEAD(request: NextRequest, ctx: RouteContext<"/go/[slug]">) {
  return handle(request, ctx, false);
}

async function handle(request: NextRequest, ctx: RouteContext<"/go/[slug]">, count: boolean) {
  const { slug: rawSlug } = await ctx.params;
  const normalised = normaliseSlug(rawSlug);
  const valid = normalised.length <= SLUG_MAX && SLUG_PATTERN.test(normalised);
  const slug = valid ? normalised : "invalid";
  const link = valid ? findGoLink(slug) : undefined;

  const ua = request.headers.get("user-agent") ?? "";
  const platform = platformFromUserAgent(ua);
  // Unknown or mistyped slugs still send phones to the right store (a typo in a
  // bio link or a QR printed before its slug was added must not lose the
  // install). They are counted with known=false so the typo shows up.
  const target = storeUrl(platform, link ? slug : "unknown", request);

  // Preview bots and HEAD requests are redirected but not counted.
  if (count && !isBot(ua)) {
    const params = request.nextUrl.searchParams;
    const utm: Record<string, string> = {};
    for (const k of UTM_KEYS) {
      const v = params.get(k);
      if (v) utm[k] = v.slice(0, 100);
    }
    const properties = {
      slug,
      known: !!link,
      video: link?.video ?? "",
      format: link?.format ?? "",
      venue: link?.venue ?? "",
      link_created: link?.created ?? "",
      platform,
      in_app_browser: inAppBrowser(ua),
      referrer_host: referrerHost(request.headers.get("referer")),
      country: request.headers.get("x-vercel-ip-country") ?? "",
      region: request.headers.get("x-vercel-ip-country-region") ?? "",
      ...utm,
    };
    after(() => capture(properties));
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      "Cache-Control": "no-store, max-age=0",
      "X-Robots-Tag": "noindex",
    },
  });
}

function storeUrl(platform: Platform, slug: string, request: NextRequest): string {
  if (platform === "iOS") {
    // App Store Connect campaign analytics: only works with the team's
    // provider token, so it is added only when that env var is set.
    const pt = process.env.APPLE_PROVIDER_TOKEN;
    if (!pt) return APP_STORE_URL;
    const u = new URL(APP_STORE_URL);
    u.searchParams.set("pt", pt);
    u.searchParams.set("ct", slug);
    u.searchParams.set("mt", "8");
    return u.toString();
  }
  if (platform === "Android") {
    // Google Play passes "referrer" to the app on first open (Install Referrer
    // API), so the app can one day attribute installs to a video.
    const u = new URL(PLAY_STORE_URL);
    u.searchParams.set("referrer", `utm_source=oneround_go&utm_medium=video&utm_campaign=${slug}`);
    return u.toString();
  }
  return new URL("/#download", request.url).toString();
}

async function capture(properties: Record<string, string | boolean>) {
  // The "phc_" project key is public by design (it ships in every PostHog web snippet), so a default is safe.
  const apiKey = process.env.POSTHOG_PROJECT_API_KEY || "phc_uyAmqdrzLzkwdfVgRwEz4GrK64KDcMf5rnGdoes9UJzk";
  if (!apiKey) return; // Not configured yet: redirect still works, click is not counted.
  try {
    await fetch(`${POSTHOG_HOST}/i/v0/e/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: apiKey,
        event: "go_link_clicked",
        distinct_id: `go_${crypto.randomUUID()}`,
        timestamp: new Date().toISOString(),
        properties: {
          ...properties,
          $process_person_profile: false,
          $geoip_disable: true,
          $lib: "oneround-website-go",
        },
      }),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    // Never let analytics break a redirect.
  }
}
