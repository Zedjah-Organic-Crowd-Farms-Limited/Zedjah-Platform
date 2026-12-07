/* Decorative botanical sprig: a stem with paired leaves, drawn in currentColor.
   Purely visual; hidden from assistive technology. Size and opacity come from the caller's CSS. */

type LeafPlacement = [x: number, y: number, rotate: number, scale: number];

const LEAVES: LeafPlacement[] = [
  [100, 165, -42, 1],
  [100, 165, 42, 1],
  [100, 128, -36, 0.85],
  [100, 128, 36, 0.85],
  [100, 96, -30, 0.68],
  [100, 96, 30, 0.68],
  [100, 68, 0, 0.5],
];

export default function Botanical({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M100 190 C101 150 99 110 100 40" />
      {LEAVES.map(([x, y, rotate, scale], i) => (
        <path
          key={i}
          d="M0 0 C14 -20 14 -50 0 -70 C-14 -50 -14 -20 0 0Z"
          fill="currentColor"
          fillOpacity={0.35}
          transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}
        />
      ))}
    </svg>
  );
}
