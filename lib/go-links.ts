import config from "@/data/go-links.json";

/*
  Per-video tracking links (https://oneround.au/go/<slug>).

  data/go-links.json is the single source of truth. One entry per video (and
  per venue edition), added by the trend radar through a pull request. The
  route in app/go/[slug]/route.ts looks the slug up here, counts the click in
  PostHog and redirects to the right app store.
*/

export type GoLink = {
  slug: string;
  video: string;
  format: string;
  venue: string;
  created: string;
};

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const SLUG_MAX = 48;

const bySlug = new Map<string, GoLink>(
  (config.links as GoLink[]).map((l) => [l.slug, l]),
);

/* Lower-cases and trims so "Give-Me-A-Sign" and "give-me-a-sign/" still match. */
export function normaliseSlug(raw: string): string {
  return decodeURIComponentSafe(raw).trim().toLowerCase().replace(/\/+$/, "");
}

export function findGoLink(slug: string): GoLink | undefined {
  return bySlug.get(slug);
}

export function allGoLinks(): GoLink[] {
  return [...bySlug.values()];
}

export type Platform = "iOS" | "Android" | "desktop";

export function platformFromUserAgent(ua: string): Platform {
  if (/iPhone|iPad|iPod/i.test(ua)) return "iOS";
  if (/Android/i.test(ua)) return "Android";
  return "desktop";
}

/* Which app's built-in browser opened the link, if any. Not personal data. */
export function inAppBrowser(ua: string): string {
  if (/Instagram/i.test(ua)) return "instagram";
  if (/musical_ly|BytedanceWebview|TikTok|trill/i.test(ua)) return "tiktok";
  if (/FBAN|FBAV|FB_IAB/i.test(ua)) return "facebook";
  if (/Snapchat/i.test(ua)) return "snapchat";
  return "none";
}

/*
  Link-preview fetchers and crawlers. Instagram, Facebook, TikTok, iMessage,
  Slack and the rest fetch a link once to build its preview card. Those are not
  people clicking, so they are redirected but never counted.
*/
const BOT_PATTERN =
  /bot|crawler|spider|preview|facebookexternalhit|Facebot|meta-externalagent|WhatsApp|TelegramBot|Slackbot|Discordbot|Twitterbot|LinkedInBot|SkypeUriPreview|Google-Read-Aloud|HeadlessChrome|curl|wget|python-requests|node-fetch|vercel-screenshot/i;

export function isBot(ua: string): boolean {
  return ua === "" || BOT_PATTERN.test(ua);
}

/* Only the referring site's host name is kept (e.g. "l.instagram.com"), never the full URL. */
export function referrerHost(referrer: string | null): string {
  if (!referrer) return "";
  try {
    return new URL(referrer).hostname.slice(0, 100);
  } catch {
    return "";
  }
}

function decodeURIComponentSafe(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}
