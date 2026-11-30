/* Decorative QR pattern for illustrations of the redeem screen (not scannable). */
export default function FakeQr({ size = 90 }: { size?: number }) {
  const cells: [number, number][] = [];
  for (let y = 0; y < 9; y++)
    for (let x = 0; x < 9; x++) {
      const finder = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5);
      if (!finder && (x * 7 + y * 13 + x * y) % 3 !== 0) cells.push([x, y]);
    }
  return (
    <svg width={size} height={size} viewBox="0 0 89 89" fill="#0A0A12" aria-hidden="true">
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x * 10} y={y * 10} width="9" height="9" rx="2" />
      ))}
      {[
        [0, 0],
        [60, 0],
        [0, 60],
      ].map(([ox, oy]) => (
        <g key={`${ox}-${oy}`}>
          <rect x={ox} y={oy} width="29" height="29" rx="6" fill="none" stroke="#0A0A12" strokeWidth="5" />
          <rect x={ox + 9} y={oy + 9} width="11" height="11" rx="2" />
        </g>
      ))}
    </svg>
  );
}
