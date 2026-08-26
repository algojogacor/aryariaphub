/**
 * Subtle film-grain texture rendered with an inline SVG feTurbulence filter.
 * Purely decorative: aria-hidden, pointer-events off, multiply blend.
 */
export function Grain({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={`grain ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <filter id="hub-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="1.44"
          numOctaves="3"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#hub-grain)" />
    </svg>
  );
}
