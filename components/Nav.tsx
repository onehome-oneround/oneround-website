/*
  The site header now lives in the root layout (components/site/SiteNav), so it
  stays mounted between pages. Inner pages still render <Nav />; it is a no-op
  so they don't get a second header.
*/
export default function Nav() {
  return null;
}
