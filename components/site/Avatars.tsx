const PALETTE = [
  ["MK", "#DCE9FB", "#0B5CC2"],
  ["JR", "#FFE4D6", "#B4501E"],
  ["AL", "#DEF4E4", "#1E7A3E"],
  ["SC", "#EFE2FC", "#6E3CAA"],
];

/* Overlapping initials, used as illustrative member avatars. */
export default function Avatars({ count = 4, ring = "#fff" }: { count?: number; ring?: string }) {
  return (
    <span className="flex" aria-hidden="true">
      {PALETTE.slice(0, count).map(([t, bg, fg], i) => (
        <span
          key={t}
          className="flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-semibold"
          style={{ marginLeft: i ? -10 : 0, background: bg, color: fg, border: `2px solid ${ring}` }}
        >
          {t}
        </span>
      ))}
    </span>
  );
}
