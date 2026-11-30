import Image from "next/image";
import Link from "next/link";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import VenueGrid from "./VenueGrid";
import FaqList from "./FaqList";
import VenueApplyForm from "./VenueApplyForm";
import { CONTACT_EMAIL, MEMBER_COUNT } from "./links";

const W = "mx-auto max-w-[1200px] px-5 md:px-8";
const BLUE = "#2387F0";

/* Example month of redemptions, for illustration only (labelled on the page). */
const MONTH = [3, 5, 4, 9, 14, 18, 6, 4, 5, 8, 12, 21, 24, 7, 5, 6, 10, 15, 23, 26, 8, 6, 7, 11, 16, 22, 25, 9];
const HOURS = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 4, 3, 3, 4, 6, 9, 13, 16, 15, 11, 6];

function Bars({ deals = true, gap = 4 }: { deals?: boolean; gap?: number }) {
  return (
    <div className="flex h-full items-end" style={{ gap }} aria-hidden="true">
      {MONTH.map((v, i) => (
        <div key={i} className="flex h-full flex-1 items-end gap-0.5">
          <div className="flex-1 rounded-t-[3px]" style={{ height: `${(v / 28) * 100}%`, background: BLUE }} />
          {deals && <div className="flex-1 rounded-t-[3px] bg-[#8FA0BC]" style={{ height: `${(Math.max(Math.floor(v / 3), 1) / 28) * 100}%` }} />}
        </div>
      ))}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[#1F2B42] bg-[#121D31] p-[18px]">
      <div className="text-sm text-[#8C98B3]">{label}</div>
      <div className="mt-1.5 text-[26px] font-semibold text-white sm:text-[30px] md:text-[34px]">{value}</div>
    </div>
  );
}

const BENEFITS = [
  ["01", "Bring people in", "Roundies give locals a reason to choose your venue and walk in, then spend while they’re there."],
  ["02", "Fill quiet periods", "Run member-only deals exactly when you want the room fuller."],
  ["03", "Get discovered", "Be the venue people see when they’re deciding where to go, and pull whole groups your way."],
];

const CONTROL = [
  ["You pick the items", "Drinks, food or entry. Change them any time."],
  ["You set the daily cap", "More on quiet nights, fewer on busy ones."],
  ["No POS changes", "We supply the scanner and screen, free."],
  ["No fees or commission", "No setup, monthly or revenue share."],
];

const FAQS = [
  { q: "What does it cost?", a: "Nothing to join. No setup fee, monthly fee or commission. Your only cost is the item itself, and only when a Roundie is redeemed." },
  { q: "Who chooses which items are Roundies?", a: "You do. A drink, a snack or entry, standalone or with a purchase. Change the mix any time from the venue portal." },
  { q: "Can we cap how many are redeemed?", a: "Yes. Set a daily cap (minimum 25 per open day), with more on the nights you want to fill." },
  { q: "What equipment do we need?", a: "We provide a scanner and a small kiosk screen. No POS integration or till changes." },
  { q: "Is this legal?", a: "Yes. OneRound was built with a liquor licensing lawyer and raised directly with OLGR. RSA obligations are unchanged." },
];

export default function VenuesHome() {
  return (
    <>
      <SiteNav side="venues" />
      <main id="main-content" className="overflow-x-clip text-[#0A0A12]">
        {/* Hero */}
        <section className={`${W} flex flex-wrap items-center gap-10 pb-16 pt-4 md:pb-24 md:pt-6`}>
          <div className="min-w-0 flex-[1_1_440px]">
            <h1 className="text-[54px] font-extrabold leading-[0.92] tracking-[-2px] sm:text-[78px] lg:text-[92px] lg:tracking-[-3.5px]">
              Fill your
              <br />
              quiet nights.
              <br />
              <span className="text-[#1E88F3]">Pay nothing.</span>
            </h1>
            <p className="mt-6 max-w-[27rem] text-lg leading-[1.45] text-[#4A5160] md:mt-7 md:text-[22px]">
              Put your venue in front of Brisbane’s going-out crowd. You only pay for the items members redeem.
            </p>
            <Link href="#apply" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#0A0A12] px-8 py-5 text-lg font-semibold text-white hover:text-white md:mt-9 md:text-xl">
              Partner with OneRound <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="relative h-[480px] min-w-0 flex-[1_1_520px] sm:h-[600px]">
            <div
              role="img"
              aria-label="The OneRound venue dashboard, with example data"
              className="absolute left-0 right-[56px] top-5 rounded-[28px] bg-[#0A1424] p-4 text-white shadow-[0_30px_70px_rgba(2,0,49,0.28)] sm:right-[120px] sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">Analytics Dashboard</span>
                <span className="rounded-[10px] bg-[#1C2840] px-3 py-1.5 text-[13px] text-[#C5CEDB]">This month</span>
              </div>
              <div className="mt-[18px] grid grid-cols-2 gap-3">
                <Stat label="Roundies redeemed" value="412" />
                <Stat label="New members" value="286" />
              </div>
              <div className="mt-3 rounded-2xl border border-[#1F2B42] bg-[#121D31] p-[18px]">
                <div className="text-sm text-[#8C98B3]">Redemptions</div>
                <div className="mt-3 h-[110px] sm:h-[130px]"><Bars /></div>
              </div>
            </div>
            <Image
              src="/images/site/phone-home.png"
              alt="Venues shown to members in the OneRound app"
              width={640}
              height={1348}
              priority
              sizes="200px"
              className="absolute bottom-0 right-0 w-[130px] drop-shadow-[0_24px_40px_rgba(2,0,49,0.25)] sm:w-[200px]"
            />
            <div className="absolute bottom-5 left-0 rounded-[22px] bg-white px-5 py-4 shadow-[0_18px_50px_rgba(2,0,49,0.18)] sm:bottom-10 sm:-left-5">
              <span className="block text-sm text-[#4A5160]">&ldquo;Going&rdquo; to redeemed</span>
              <span className="block text-[32px] font-bold text-[#1E88F3]">86%</span>
            </div>
          </div>
        </section>

        <VenueGrid title="Already on OneRound" />

        {/* Benefits */}
        <section id="how" className={`${W} scroll-mt-6 py-20 md:py-28`}>
          <h2 className="max-w-[16ch] text-[40px] font-bold leading-none tracking-[-1.5px] md:text-[64px] md:tracking-[-2px]">
            More people through the door. Zero risk.
          </h2>
          <div className="mt-12 grid gap-8 md:mt-14 md:grid-cols-3">
            {BENEFITS.map(([n, t, d]) => (
              <div key={n} className="border-t-[3px] border-[#0A0A12] pt-5">
                <span className="text-[15px] font-semibold text-[#0B5CC2]">{n}</span>
                <h3 className="mt-2.5 text-[26px] font-bold leading-tight tracking-[-0.5px] md:text-[28px]">{t}</h3>
                <p className="mt-2.5 text-[17px] leading-normal text-[#4A5160] md:text-lg">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Dashboard */}
        <section id="dashboard" className="scroll-mt-6 bg-[#0A1424] text-white">
          <div className={`${W} py-20 md:py-[104px]`}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[44px] font-bold leading-none tracking-[-1.5px] md:text-[64px] md:tracking-[-2px]">See every visit.</h2>
              <p className="max-w-[26rem] text-lg leading-normal text-[#9AA6C0] md:text-[19px]">
                Your venue portal shows who’s coming in, when, and what they redeem.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 md:mt-12 md:grid-cols-12">
              <div className="md:col-span-3"><Stat label="Roundies redeemed" value="412" /></div>
              <div className="md:col-span-3"><Stat label="Deals redeemed" value="138" /></div>
              <div className="md:col-span-3"><Stat label="Unique members" value="286" /></div>
              <div className="md:col-span-3"><Stat label="Offer impressions" value="9,840" /></div>
              <div className="col-span-2 rounded-[20px] border border-[#1F2B42] bg-[#121D31] p-5 md:col-span-8 md:p-6">
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="font-semibold">Redemptions overview</span>
                  <span className="flex gap-4 text-sm text-[#8C98B3]">
                    <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: BLUE }} /> Roundies</span>
                    <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-[3px] bg-[#8FA0BC]" /> Deals</span>
                  </span>
                </div>
                <div className="mt-5 h-[160px] md:h-[220px]"><Bars gap={6} /></div>
              </div>
              <div className="col-span-2 flex flex-col gap-4 md:col-span-4">
                <div className="flex-1 rounded-[20px] p-6" style={{ background: BLUE }}>
                  <span className="text-[#DCEBFC]">&ldquo;Going&rdquo; to redeemed</span>
                  <p className="mt-1.5 text-[56px] font-bold leading-none tracking-[-1.5px]">86%</p>
                  <span className="mt-2 block text-[15px] text-[#DCEBFC]">168 going · 144 came in</span>
                </div>
                <div className="flex-1 rounded-[20px] border border-[#1F2B42] bg-[#121D31] p-6">
                  <span className="font-semibold">Busiest hours</span>
                  <div className="mt-3.5 flex h-[70px] items-end gap-[3px]" aria-hidden="true">
                    {HOURS.map((h, i) => (
                      <div key={i} className="flex-1 rounded-t-[3px]" style={{ height: `${Math.max((h / 16) * 100, 3)}%`, background: h < 12 ? "#4B5A78" : BLUE }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#6C7894]">Example data for illustration.</p>
          </div>
        </section>

        {/* $0 */}
        <section className={`${W} pt-20 md:pt-28`}>
          <div className="flex flex-wrap gap-10 rounded-[32px] bg-[#F3F6FB] p-7 md:rounded-[40px] md:p-14">
            <div className="min-w-0 flex-[1_1_320px]">
              <p className="text-[110px] font-extrabold leading-[0.9] tracking-[-5px] text-[#1E88F3] md:text-[140px] md:tracking-[-6px]">$0</p>
              <h2 className="mt-4 text-[30px] font-bold leading-tight tracking-[-0.8px] md:text-4xl">to join, list and promote your venue.</h2>
              <p className="mt-3 text-lg text-[#4A5160]">You only cover the items members redeem.</p>
            </div>
            <div className="grid min-w-0 flex-[2_1_520px] gap-4 sm:grid-cols-2">
              {CONTROL.map(([t, d]) => (
                <div key={t} className="rounded-3xl bg-white p-7">
                  <p className="text-[22px] font-semibold">{t}</p>
                  <p className="mt-2 text-[17px] leading-normal text-[#4A5160]">{d}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-6 text-center text-lg text-[#4A5160]">
            Join the venues already reaching {MEMBER_COUNT} OneRound members.
          </p>
        </section>

        <FaqList title="Venue questions" aside={<>Or email {CONTACT_EMAIL}.</>} items={FAQS} />

        {/* Apply */}
        <section id="apply" className="scroll-mt-6 bg-[#020031] text-white">
          <div className={`${W} flex flex-wrap gap-14 py-20 md:py-[104px]`}>
            <div className="min-w-0 flex-[1_1_320px]">
              <h2 className="text-[48px] font-bold leading-[0.98] tracking-[-2px] md:text-[72px] md:tracking-[-2.5px]">
                Partner with
                <br />
                OneRound.
              </h2>
              <p className="mt-5 text-lg leading-normal text-[#B9C0E4] md:text-xl">Tell us about your venue and we’ll be in touch.</p>
            </div>
            <div className="min-w-0 flex-[1_1_520px]">
              <VenueApplyForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />

      {/* Sticky enquiry bar on phones */}
      <div className="fixed inset-x-3 bottom-3 z-30 md:hidden">
        <Link href="#apply" className="block rounded-full bg-[#0A0A12] px-6 py-4 text-center text-[17px] font-semibold text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:text-white">
          Partner with OneRound
        </Link>
      </div>
    </>
  );
}
