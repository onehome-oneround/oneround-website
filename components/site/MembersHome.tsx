import Image from "next/image";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import VenueGrid from "./VenueGrid";
import FaqList from "./FaqList";
import FakeQr from "./FakeQr";
import Avatars from "./Avatars";
import GetAppLink from "./GetAppLink";
import StoreButtons from "./StoreButtons";
import { CONTACT_EMAIL, MEMBER_COUNT } from "./links";

const W = "mx-auto max-w-[1200px] px-5 md:px-8";

function Check({ color = "#1E7A3E" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

const FAQS = [
  { q: "What’s a Roundie?", a: "One item on us at a partner venue: a drink, a snack or entry. Members get a new one every 12 hours." },
  { q: "How is a Roundie different from a Deal?", a: "A Roundie is one item on us. A Deal is a member-only offer, like a discount on your usual or a weekly perk. Your membership gets you both." },
  { q: "How much does it cost?", a: "$9.99 a month. Cancel any time in your App Store or Google Play subscriptions." },
  { q: "Can I see where my friends are going?", a: "Yes, and that part is free for everyone." },
  { q: "Do I need to be 18+?", a: "Yes. Membership is 18+ and venues check ID at service, same as anywhere else." },
];

export default function MembersHome() {
  return (
    <>
      <SiteNav side="members" />
      <main id="main-content" className="overflow-x-clip text-[#0A0A12]">
        {/* Hero */}
        <section className={`${W} flex flex-wrap items-center gap-10 pb-16 pt-4 md:pb-24 md:pt-6`}>
          <div className="min-w-0 flex-[1_1_440px]">
            <h1 className="text-[56px] font-extrabold leading-[0.92] tracking-[-2px] sm:text-[80px] lg:text-[104px] lg:tracking-[-4px]">
              Your round.
              <br />
              Every day.
              <br />
              <span className="text-[#1E88F3]">On us.</span>
            </h1>
            <p className="mt-6 max-w-[27rem] text-lg leading-[1.45] text-[#4A5160] md:mt-7 md:text-[22px]">
              A drink or bite at Brisbane’s best bars, pubs and clubs, with a new one ready every 12 hours.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-[18px] md:mt-9">
              <GetAppLink placement="hero" className="inline-flex items-center gap-3 rounded-full bg-[#0A0A12] px-8 py-5 text-lg font-semibold text-white hover:text-white md:text-xl">
                Get your first Roundie <span aria-hidden="true">→</span>
              </GetAppLink>
              <span className="flex items-center gap-2.5 text-[#4A5160]">
                <Avatars />
                {MEMBER_COUNT} members in Brisbane
              </span>
            </div>
          </div>
          <div className="relative h-[460px] min-w-0 flex-[1_1_480px] sm:h-[640px]">
            <Image
              src="/images/hero-user.png"
              alt="Friends out at a Brisbane bar"
              width={1024}
              height={1536}
              priority
              sizes="(min-width: 1024px) 460px, 78vw"
              className="absolute left-0 top-0 h-[400px] w-[78%] rounded-[32px] object-cover sm:h-[560px] sm:rounded-[36px]"
            />
            <Image
              src="/images/site/phone-home.png"
              alt="The OneRound home screen"
              width={640}
              height={1348}
              priority
              sizes="210px"
              className="absolute bottom-0 right-0 w-[150px] drop-shadow-[0_24px_40px_rgba(2,0,49,0.25)] sm:w-[210px]"
            />
            <div className="absolute bottom-[90px] left-0 flex items-center gap-3.5 rounded-[22px] bg-white px-4 py-3.5 shadow-[0_18px_50px_rgba(2,0,49,0.18)] sm:bottom-[120px] sm:-left-6 sm:px-5 sm:py-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#E3F4E8]"><Check /></span>
              <span>
                <span className="block font-semibold sm:text-[17px]">Roundie redeemed</span>
                <span className="text-sm text-[#4A5160] sm:text-[15px]">Schooner of XXXX Gold · The Normanby</span>
              </span>
            </div>
            <div className="absolute left-4 top-4 flex items-center gap-2.5 rounded-full bg-white/95 py-2.5 pl-2.5 pr-4 shadow-[0_10px_30px_rgba(2,0,49,0.14)] sm:left-9 sm:top-7">
              <Avatars count={3} />
              <span className="font-semibold">38 going tonight</span>
            </div>
          </div>
        </section>

        <VenueGrid id="venues" title="Where you can use it" />

        {/* Bento */}
        <section id="how" className={`${W} scroll-mt-6 pt-20 md:pt-28`}>
          <h2 className="max-w-[22ch] text-[40px] font-bold leading-none tracking-[-1.5px] md:text-[64px] md:tracking-[-2px]">
            One app. Three ways to win the night.
          </h2>
          <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-12">
            <article className="relative min-h-[380px] overflow-hidden rounded-[32px] bg-[#020031] md:col-span-7 md:min-h-[520px]">
              <Image src="/images/feature-roundie.png" alt="A Roundie being redeemed at the bar" fill sizes="(min-width: 768px) 700px, 100vw" className="object-cover opacity-75" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#020031]/95 to-transparent p-7 text-white md:p-9">
                <p className="font-semibold text-[#9CC8F7]">Roundies</p>
                <h3 className="mt-2 text-[34px] font-bold leading-[1.02] tracking-[-1px] md:text-[44px]">
                  A round on us,
                  <br />
                  every 12 hours.
                </h3>
              </div>
            </article>
            <div className="flex flex-col gap-5 md:col-span-5">
              <article className="flex flex-1 flex-col justify-between gap-6 rounded-[32px] bg-[#1E88F3] p-7 text-white md:p-9">
                <p className="font-semibold text-[#DCEBFC]">Deals</p>
                <div className="flex max-w-[360px] items-center gap-3.5 rounded-[20px] bg-white p-4 text-[#0A0A12] shadow-[0_14px_30px_rgba(2,0,49,0.18)]" aria-hidden="true">
                  <span className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-[14px] bg-[#DCE9FB]">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B5CC2" strokeWidth="2"><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" /><circle cx="8" cy="8" r="1.6" fill="#0B5CC2" /></svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">Two-for-one cocktails</span>
                    <span className="block text-sm text-[#4A5160]">Thursdays · 5 to 7pm</span>
                  </span>
                  <span className="rounded-full bg-[#E3F4E8] px-2.5 py-1 text-[13px] font-semibold text-[#1E6B38]">Members</span>
                </div>
                <h3 className="text-[28px] font-bold leading-[1.05] tracking-[-0.8px] md:text-[32px]">Member-only offers you won’t find anywhere else.</h3>
              </article>
              <article className="flex flex-1 flex-col justify-between gap-6 rounded-[32px] bg-[#F3F6FB] p-7 md:p-9">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-[#0B5CC2]">Social · free for everyone</p>
                  <Avatars ring="#F3F6FB" />
                </div>
                <h3 className="text-[28px] font-bold leading-[1.05] tracking-[-0.8px] md:text-[36px]">See where your mates are heading.</h3>
              </article>
            </div>
          </div>
        </section>

        {/* Three taps */}
        <section className={`${W} pb-20 pt-16 md:pb-[104px] md:pt-[72px]`}>
          <div className="flex flex-wrap items-center gap-8">
            <h2 className="min-w-0 flex-[1_1_320px] text-[40px] font-bold leading-none tracking-[-1.5px] md:text-[56px]">
              Three taps to
              <br />
              your round.
            </h2>
            <ol className="grid min-w-0 flex-[2_1_640px] gap-[18px] sm:grid-cols-3">
              <li className="flex flex-col gap-4">
                <div className="flex h-[150px] flex-col justify-center gap-2.5 rounded-3xl bg-[#F3F6FB] p-5" aria-hidden="true">
                  {[["the-normanby", "The Normanby"], ["the-magee", "The Magee"]].map(([s, n]) => (
                    <div key={s} className="flex items-center gap-3 rounded-[14px] bg-white px-3 py-2">
                      <Image src={`/venues/round/${s}.jpg`} alt="" width={72} height={72} className="h-9 w-9 rounded-full object-cover" />
                      <span className="text-[15px] font-semibold">{n}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t-[3px] border-[#0A0A12] pt-3.5">
                  <span className="text-[15px] font-semibold text-[#0B5CC2]">01</span>
                  <p className="mt-1.5 text-[22px] font-semibold">Pick a venue</p>
                </div>
              </li>
              <li className="flex flex-col gap-4">
                <div className="flex h-[150px] flex-col justify-center gap-2.5 rounded-3xl bg-[#F3F6FB] p-5" aria-hidden="true">
                  {["Schooner of XXXX Gold", "Mimosa"].map((n) => (
                    <div key={n} className="flex items-center justify-between gap-2.5 rounded-[14px] bg-white px-3.5 py-3">
                      <span className="text-[15px] font-semibold">{n}</span>
                      <span className="rounded-full bg-[#E3F4E8] px-2 py-1 text-xs font-semibold text-[#1E6B38]">25 left</span>
                    </div>
                  ))}
                </div>
                <div className="border-t-[3px] border-[#0A0A12] pt-3.5">
                  <span className="text-[15px] font-semibold text-[#0B5CC2]">02</span>
                  <p className="mt-1.5 text-[22px] font-semibold">Pick a Roundie</p>
                </div>
              </li>
              <li className="flex flex-col gap-4">
                <div className="flex h-[150px] items-center gap-4 rounded-3xl bg-[#F3F6FB] p-5" aria-hidden="true">
                  <div className="rounded-2xl bg-white p-3"><FakeQr size={90} /></div>
                  <span className="text-[15px] font-semibold leading-snug">
                    Staff scan it.
                    <br />
                    <span className="text-[#1E7A3E]">Enjoy.</span>
                  </span>
                </div>
                <div className="border-t-[3px] border-[#0A0A12] pt-3.5">
                  <span className="text-[15px] font-semibold text-[#0B5CC2]">03</span>
                  <p className="mt-1.5 text-[22px] font-semibold">Redeem and show your code</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* Know before you go */}
        <section className="overflow-hidden bg-[#020031] text-white">
          <div className={`${W} flex flex-wrap items-center gap-14 pt-20 md:pt-[104px]`}>
            <div className="min-w-0 flex-[1_1_420px] pb-4 md:pb-[104px]">
              <h2 className="text-[48px] font-bold leading-[0.98] tracking-[-2px] md:text-[72px] md:tracking-[-2.5px]">
                Know before
                <br />
                you go.
              </h2>
              <p className="mt-6 max-w-[26rem] text-lg leading-normal text-[#B9C0E4] md:text-[21px]">
                See where your mates and the crowd are heading tonight, and let them know where you’ll be.
              </p>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {[["the-normanby", "The Normanby · 38 going"], ["the-magee", "The Magee · 21 going"]].map(([s, t]) => (
                  <span key={s} className="flex items-center gap-2.5 rounded-full bg-white/10 py-2 pl-2 pr-4">
                    <Image src={`/venues/round/${s}.jpg`} alt="" width={72} height={72} className="h-9 w-9 rounded-full object-cover" />
                    <span className="font-medium">{t}</span>
                  </span>
                ))}
              </div>
            </div>
            <div className="relative mx-auto mb-16 h-[460px] w-full max-w-[400px] flex-[0_1_470px] md:mb-[104px] md:h-[560px] md:max-w-none">
              <Image src="/images/site/phone-rewards.png" alt="The Rewards screen in the OneRound app" width={640} height={1348} sizes="220px" className="absolute right-0 top-16 w-[180px] drop-shadow-[0_24px_40px_rgba(0,0,0,0.35)] md:w-[220px]" />
              <Image src="/images/site/phone-social.png" alt="The Social screen in the OneRound app" width={640} height={1348} sizes="250px" className="absolute left-0 top-0 w-[200px] drop-shadow-[0_24px_40px_rgba(0,0,0,0.35)] md:w-[250px]" />
            </div>
          </div>
        </section>

        <FaqList title="Questions" aside={<>Anything else, email {CONTACT_EMAIL}.</>} items={FAQS} />

        {/* $9.99 band, also the desktop download section that /get sends to */}
        <section id="download" className={`${W} scroll-mt-6 pb-24 md:pb-28`}>
          <div className="relative flex flex-wrap items-center gap-10 overflow-hidden rounded-[32px] bg-gradient-to-br from-[#1E88F3] to-[#0B5CC2] px-6 py-14 text-white md:rounded-[40px] md:px-16 md:py-[72px]">
            <div aria-hidden="true" className="absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-white/[0.08]" />
            <div className="relative min-w-0 flex-[1_1_440px]">
              <p className="flex flex-wrap items-baseline gap-3">
                <span className="text-[84px] font-extrabold leading-[0.9] tracking-[-4px] md:text-[120px] md:tracking-[-5px]">$9.99</span>
                <span className="text-[22px] font-semibold text-[#DCEBFC] md:text-[26px]">a month</span>
              </p>
              <p className="mt-3.5 text-2xl font-semibold md:text-[28px]">Less than a schooner.</p>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {["A new Roundie every 12 hours", "Member-only Deals", "Cancel any time"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5 rounded-full bg-white/[0.16] py-2.5 pl-3 pr-[18px] font-medium md:text-[17px]">
                    <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-white"><Check color="#1E88F3" /></span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-9 md:hidden">
                <GetAppLink placement="price_band" className="inline-flex items-center gap-3 rounded-full bg-[#0A0A12] px-8 py-5 text-lg font-semibold text-white hover:text-white">
                  Get your first Roundie <span aria-hidden="true">→</span>
                </GetAppLink>
              </div>
              <div className="mt-9 hidden items-center gap-6 md:flex">
                <div className="rounded-2xl bg-white p-3">
                  <Image src="/images/site/qr-get.svg" alt="Scan to download OneRound" width={96} height={96} unoptimized />
                </div>
                <div>
                  <p className="mb-3 font-semibold text-[#DCEBFC]">Scan with your phone, or</p>
                  <StoreButtons placement="price_band" />
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="relative mx-auto h-[470px] w-[320px] flex-none md:w-[400px]">
              <div className="absolute left-[30px] top-0 h-[470px] w-[230px] rotate-6 rounded-[40px] bg-[#0E1020] p-2.5 drop-shadow-[0_24px_40px_rgba(0,0,0,0.3)] md:left-[70px]">
                <div className="flex h-full w-full flex-col items-center rounded-[31px] bg-white px-[18px] pb-[22px] pt-[18px] text-[#0A0A12]">
                  <div className="h-[22px] w-20 rounded-full bg-[#0E1020]" />
                  <p className="mt-[22px] text-[13px] text-[#5B6270]">Show this to staff</p>
                  <p className="mt-1 text-center text-lg font-bold leading-tight">Schooner of XXXX Gold</p>
                  <p className="mt-1 text-[13px] text-[#5B6270]">The Normanby</p>
                  <div className="mt-5 rounded-[20px] bg-[#F3F6FB] p-4"><FakeQr size={140} /></div>
                  <div className="mt-auto w-full rounded-full bg-[#0B5CC2] py-3 text-center text-sm font-semibold text-white">Roundie ready</div>
                </div>
              </div>
              <div className="absolute bottom-1.5 left-0 flex items-center gap-3 rounded-[20px] bg-white px-[18px] py-3.5 text-[#0A0A12] shadow-[0_16px_40px_rgba(0,0,0,0.2)] md:left-[60px]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E3F4E8]"><Check /></span>
                <span>
                  <span className="block font-semibold">Next Roundie ready</span>
                  <span className="text-sm text-[#4A5160]">in 11h 42m</span>
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />

      {/* Sticky download bar on phones */}
      <div className="fixed inset-x-3 bottom-3 z-30 md:hidden">
        <GetAppLink placement="sticky_mobile" className="flex items-center justify-between rounded-full bg-[#0A0A12] px-6 py-4 text-[17px] font-semibold text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:text-white">
          <span>Get your first Roundie</span>
          <span aria-hidden="true">→</span>
        </GetAppLink>
      </div>
    </>
  );
}
