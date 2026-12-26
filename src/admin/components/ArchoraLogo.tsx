interface ArchoraLogoProps {
  compact?: boolean;
}

/**
 * Renders the founder's official ARCHORA logo (/assets/aistudio/image_a6c18459.png, 447x447)
 * cleanly cropped via SVG viewBox to isolate the iconic sculpted blue-gradient ribbon 'A'
 * inside a luminous pearl emblem tile, paired with dark-luxury typography for high legibility
 * on obsidian glass headers and footers.
 */
export function ArchoraLogo({ compact = false }: ArchoraLogoProps) {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 select-none">
      <span className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg sm:rounded-xl bg-white p-1 shadow-[0_0_20px_-5px_rgba(56,189,248,0.55)] ring-1 ring-[#E5C17B]/45 shrink-0 overflow-hidden">
        <svg
          viewBox="112 96 224 166"
          className="w-full h-full"
          role="img"
          aria-label="ARCHORA emblem"
        >
          <image
            href="/assets/aistudio/image_a6c18459.png"
            x="0"
            y="0"
            width="447"
            height="447"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none text-left">
        <span className="text-[15.5px] sm:text-[18px] font-bold tracking-[0.13em] text-white uppercase whitespace-nowrap">
          ARCHORA
        </span>
        {!compact && (
          <span className="mt-0.5 sm:mt-1 text-[7px] sm:text-[8px] font-medium tracking-[0.2em] sm:tracking-[0.24em] text-[#E5C17B]/90 uppercase whitespace-nowrap">
            Healthcare Architecture
          </span>
        )}
      </span>
    </span>
  );
}
