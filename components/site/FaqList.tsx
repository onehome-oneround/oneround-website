/* Centred FAQ: native <details>, so it works with no JavaScript. */
export default function FaqList({
  title,
  aside,
  items,
}: {
  title: string;
  aside: React.ReactNode;
  items: { q: string; a: string }[];
}) {
  return (
    <section id="faq" className="mx-auto max-w-[880px] scroll-mt-24 px-5 py-20 md:px-8 md:py-24">
      <div className="text-center">
        <h2 className="text-[40px] font-bold leading-none tracking-[-1.5px] md:text-[56px]">{title}</h2>
        <p className="mx-auto mt-4 max-w-[30rem] text-lg leading-relaxed text-[#4A5160]">{aside}</p>
      </div>
      <div className="mt-10 border-t border-[#E3E8F0]">
        {items.map((it, i) => (
          <details key={it.q} open={i === 0} className="group border-b border-[#E3E8F0] py-5 md:py-[22px]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold md:text-[21px] [&::-webkit-details-marker]:hidden">
              {it.q}
              <span aria-hidden="true" className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#F3F6FB] text-[#0B5CC2] transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 pr-12 text-[17px] leading-relaxed text-[#4A5160] md:text-lg">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
