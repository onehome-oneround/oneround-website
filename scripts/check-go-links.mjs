// Checks data/go-links.json before a PR is merged: valid slugs, no duplicates,
// required fields present, partner venues only. Run: npm run check:go-links
import { readFileSync } from "node:fs";

const PARTNER_VENUES = new Set([
  "", "The Normanby", "The Magee", "Sugar", "Mi Casa", "Spice", "Pig 'N' Whistle",
  "Warehouse 25", "Johnny Ringo's", "Eclipse", "Summa House", "Pawn & Co",
  "Viscosity", "The Last Man Standing",
]);
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const { links } = JSON.parse(readFileSync(new URL("../data/go-links.json", import.meta.url), "utf8"));
const seen = new Set();
const errors = [];
for (const [i, l] of links.entries()) {
  const where = `entry ${i} (${l.slug ?? "no slug"})`;
  if (!SLUG.test(l.slug ?? "") || l.slug.length > 48) errors.push(`${where}: bad slug`);
  if (seen.has(l.slug)) errors.push(`${where}: duplicate slug`);
  seen.add(l.slug);
  for (const k of ["video", "format", "created"]) if (!l[k]) errors.push(`${where}: missing ${k}`);
  if (typeof l.venue !== "string" || !PARTNER_VENUES.has(l.venue)) errors.push(`${where}: venue "${l.venue}" is not a partner venue`);
  if (l.created && !DATE.test(l.created)) errors.push(`${where}: created must be YYYY-MM-DD`);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`go-links ok: ${links.length} links`);
