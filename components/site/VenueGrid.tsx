import Image from "next/image";
import { publicVenues } from "@/components/venues";

/* Every confirmed partner venue as a round logo. Add a venue in venues.ts and it shows here. */
export default function VenueGrid({ title, id }: { title: string; id?: string }) {
  const list = [...publicVenues].sort((a, b) => a.name.replace(/^The /, "").localeCompare(b.name.replace(/^The /, "")));
  return (
    <section id={id} aria-label="Partner venues" className="scroll-mt-24 bg-[#F3F6FB] py-12 md:py-14">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-14">
        <h2 className="text-center text-[24px] font-bold tracking-[-0.5px] md:text-[28px]">{title}</h2>
        <ul className="mt-8 grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 md:grid-cols-7 md:gap-x-4 md:gap-y-7">
          {list.map((v) => (
            <li key={v.slug} className="flex flex-col items-center gap-2.5 text-center">
              <Image
                src={`/venues/round/${v.slug}.jpg`}
                alt=""
                width={152}
                height={152}
                className="h-16 w-16 rounded-full object-cover shadow-[0_0_0_1px_#E3E8F0] md:h-[76px] md:w-[76px]"
              />
              <span className="text-[13px] font-medium leading-tight text-[#3B4250] md:text-sm">{v.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
