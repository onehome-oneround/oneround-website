import { APP_STORE_URL, PLAY_STORE_URL } from "@/components/site/links";

/*
  One link for every "Get the app" button, ad and QR code: iPhones go to the
  App Store, Android to Google Play, and everyone else (desktop) to the members
  page's download section, which shows both stores and a QR code. Reading the
  user agent makes this route dynamic, which is intended.
*/
export async function GET(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  let target: string;
  if (/iPhone|iPad|iPod/i.test(ua)) target = APP_STORE_URL;
  else if (/Android/i.test(ua)) target = PLAY_STORE_URL;
  else target = new URL("/#download", request.url).toString();
  return Response.redirect(target, 302);
}
