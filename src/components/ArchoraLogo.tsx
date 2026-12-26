interface ArchoraLogoProps {
  compact?: boolean;
  tone?: 'dark' | 'light';
}

/**
 * Renders the official ARCHORA emblem (/assets/aistudio/image_a6c18459.webp, 447x447)
 * cleanly cropped via SVG viewBox alongside refined architectural typography.
 * Use tone="dark" on white/light headers and tone="light" on deep navy footers.
 */
export function ArchoraLogo({ compact = false, tone = 'dark' }: ArchoraLogoProps) {
  const isLightText = tone === 'light';
  return (
    <span className="inline-flex items-center gap-2.5 select-none shrink-0">
      <span
        className={`relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-md bg-white p-1 shrink-0 overflow-hidden ${
          isLightText ? 'ring-1 ring-white/20' : 'border border-[#DCE4EF]'
        }`}
      >
        <svg
          viewBox="112 96 224 166"
          className="w-full h-full"
          role="img"
          aria-label="ARCHORA emblem"
        >
          <image
            href="/assets/aistudio/image_a6c18459.webp"
            x="0"
            y="0"
            width="447"
            height="447"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none text-left">
        <span
          className={`text-[15.5px] sm:text-[17px] font-bold tracking-[0.14em] uppercase whitespace-nowrap ${
            isLightText ? 'text-white' : 'text-[#0B2545]'
          }`}
        >
          ARCHORA
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[8px] font-medium tracking-[0.18em] uppercase whitespace-nowrap ${
              isLightText ? 'text-slate-300' : 'text-[#0F4C9C]'
            }`}
          >
            Healthcare Architecture
          </span>
        )}
      </span>
    </span>
  );
}
