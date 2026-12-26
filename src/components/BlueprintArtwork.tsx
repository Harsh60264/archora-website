interface BlueprintArtworkProps {
  variant: 'hospital' | 'radiology' | 'surgical';
  className?: string;
}

export function BlueprintArtwork({ variant, className = '' }: BlueprintArtworkProps) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#0B2545] blueprint-grid-light ${className}`}
    >
      {/* Subtle twilight glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            variant === 'hospital'
              ? 'radial-gradient(circle at 68% 45%, rgba(56,189,248,0.16), transparent 58%), radial-gradient(circle at 28% 80%, rgba(229,193,123,0.12), transparent 55%)'
              : variant === 'radiology'
                ? 'radial-gradient(circle at 50% 48%, rgba(56,189,248,0.18), transparent 56%), radial-gradient(circle at 75% 75%, rgba(229,193,123,0.1), transparent 52%)'
                : 'radial-gradient(circle at 38% 55%, rgba(229,193,123,0.16), transparent 58%), radial-gradient(circle at 72% 32%, rgba(56,189,248,0.14), transparent 52%)',
        }}
      />

      {variant === 'hospital' && (
        <svg
          viewBox="0 0 600 320"
          fill="none"
          className="relative w-full h-full"
          aria-hidden="true"
        >
          {/* Baseline & elevation ticks */}
          <path d="M24 274H576" stroke="#E5C17B" strokeOpacity="0.45" strokeWidth="1" />
          <path d="M24 282H576" stroke="#38BDF8" strokeOpacity="0.16" strokeWidth="0.7" />
          {/* Left wing CAD wireframe */}
          <path
            d="M84 102L192 84V274H84V102Z"
            stroke="#38BDF8"
            strokeWidth="1.2"
            strokeOpacity="0.75"
          />
          <path
            d="M84 134L192 118M84 166L192 152M84 198L192 186M84 230L192 220"
            stroke="#38BDF8"
            strokeWidth="0.75"
            strokeOpacity="0.42"
          />
          <path
            d="M112 97V274M140 93V274M166 88V274"
            stroke="#38BDF8"
            strokeWidth="0.65"
            strokeOpacity="0.32"
          />
          {/* Skybridge link */}
          <rect
            x="192"
            y="148"
            width="136"
            height="28"
            stroke="#E5C17B"
            strokeWidth="1.25"
            fill="#E5C17B"
            fillOpacity="0.06"
          />
          <path d="M192 162H328M226 148V176M260 148V176M294 148V176" stroke="#38BDF8" strokeWidth="0.8" strokeOpacity="0.55" />
          {/* Glass atrium dome */}
          <path
            d="M180 274A72 72 0 0 1 324 274"
            stroke="#E5C17B"
            strokeWidth="1.4"
            fill="#38BDF8"
            fillOpacity="0.07"
          />
          <path
            d="M204 274A48 68 0 0 1 300 274M252 202V274M188 242H316"
            stroke="#38BDF8"
            strokeWidth="0.75"
            strokeOpacity="0.48"
          />
          {/* Right acute care curved tower */}
          <path
            d="M328 74C380 48 456 54 504 82V274H328V74Z"
            stroke="#E5C17B"
            strokeWidth="1.35"
            fill="#E5C17B"
            fillOpacity="0.05"
          />
          {[104, 134, 164, 194, 224, 250].map((y) => (
            <path
              key={y}
              d={`M328 ${y}C384 ${y - 16} 454 ${y - 10} 504 ${y + 6}`}
              stroke="#E5C17B"
              strokeWidth="0.85"
              strokeOpacity="0.55"
            />
          ))}
          {/* Dimension line top */}
          <path d="M84 52H504M84 44V60M504 44V60M328 44V60" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="0.8" strokeDasharray="4 4" />
          <text x="190" y="42" fill="#38BDF8" fontSize="10" fontFamily="IBM Plex Mono, monospace" opacity="0.8">
            WING A · IPD / OT
          </text>
          <text x="372" y="42" fill="#E5C17B" fontSize="10" fontFamily="IBM Plex Mono, monospace" opacity="0.85">
            WING B · ACUTE TOWER
          </text>
          <text x="28" y="298" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            EL +0.00 M  /  NABH 6TH ED. ELEVATION
          </text>
        </svg>
      )}

      {variant === 'radiology' && (
        <svg
          viewBox="0 0 600 320"
          fill="none"
          className="relative w-full h-full"
          aria-hidden="true"
        >
          {/* Plan view shielding perimeter */}
          <rect
            x="78"
            y="52"
            width="444"
            height="214"
            rx="4"
            stroke="#E5C17B"
            strokeWidth="1.4"
            strokeOpacity="0.7"
          />
          <rect
            x="92"
            y="66"
            width="196"
            height="186"
            stroke="#38BDF8"
            strokeWidth="1.3"
            fill="#38BDF8"
            fillOpacity="0.06"
          />
          {/* Double line RF Faraday cage indicator */}
          <rect
            x="98"
            y="72"
            width="184"
            height="174"
            stroke="#38BDF8"
            strokeWidth="0.75"
            strokeDasharray="5 3"
            strokeOpacity="0.7"
          />
          {/* 3T MRI gantry ring schematic */}
          <circle cx="190" cy="158" r="46" stroke="#38BDF8" strokeWidth="1.35" />
          <circle cx="190" cy="158" r="28" stroke="#E5C17B" strokeWidth="1.2" strokeOpacity="0.85" />
          <circle cx="190" cy="158" r="76" stroke="#38BDF8" strokeWidth="0.65" strokeDasharray="3 5" strokeOpacity="0.5" />
          <rect x="176" y="158" width="28" height="66" rx="3" stroke="#E5C17B" strokeWidth="1" fill="#050811" />
          <text x="116" y="88" fill="#38BDF8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            3T MRI · RF CAGE
          </text>
          {/* 128-Slice CT Suite */}
          <rect
            x="306"
            y="66"
            width="202"
            height="112"
            stroke="#E5C17B"
            strokeWidth="1.2"
            fill="#E5C17B"
            fillOpacity="0.05"
          />
          <circle cx="408" cy="122" r="28" stroke="#E5C17B" strokeWidth="1.2" />
          <rect x="396" y="122" width="24" height="44" rx="2" stroke="#38BDF8" strokeWidth="1" fill="#050811" />
          <text x="322" y="86" fill="#E5C17B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            128-SLICE CT · AERB
          </text>
          {/* Control & NABL Lab strip */}
          <rect x="306" y="190" width="202" height="62" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.7" />
          <path d="M372 190V252M438 190V252" stroke="#38BDF8" strokeWidth="0.75" strokeOpacity="0.4" />
          <text x="322" y="226" fill="#CBD5E1" fontSize="9" fontFamily="IBM Plex Mono, monospace">
            CONSOLE · NABL WORKFLOW
          </text>
          <text x="78" y="294" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            AERB SHIELDED PLAN  /  5-GAUSS CONTAINMENT LINE
          </text>
        </svg>
      )}

      {variant === 'surgical' && (
        <svg
          viewBox="0 0 600 320"
          fill="none"
          className="relative w-full h-full"
          aria-hidden="true"
        >
          {/* Isometric cleanroom surgical suite */}
          <path d="M90 220L300 124L510 220L300 288L90 220Z" stroke="#E5C17B" strokeWidth="1.25" strokeOpacity="0.6" fill="#E5C17B" fillOpacity="0.04" />
          <path d="M126 204L300 124L474 204" stroke="#38BDF8" strokeWidth="0.75" strokeOpacity="0.35" />
          {/* OT 1 & OT 2 laminar blocks */}
          <path
            d="M148 190L246 144L322 180L224 226L148 190Z"
            stroke="#38BDF8"
            strokeWidth="1.35"
            fill="#38BDF8"
            fillOpacity="0.1"
          />
          <path
            d="M148 190V116L246 70L322 106V180"
            stroke="#38BDF8"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          <path d="M148 116L224 152L322 106M224 152V226" stroke="#38BDF8" strokeWidth="0.85" strokeOpacity="0.55" />
          {/* Laminar downward airflow vectors */}
          <path d="M214 106V162M234 98V154M254 108V164" stroke="#E5C17B" strokeWidth="1" strokeDasharray="3 3" />
          {/* OT 2 */}
          <path
            d="M294 218L392 172L464 206L366 252L294 218Z"
            stroke="#E5C17B"
            strokeWidth="1.35"
            fill="#E5C17B"
            fillOpacity="0.08"
          />
          <path
            d="M294 218V148L392 102L464 136V206"
            stroke="#E5C17B"
            strokeWidth="1"
            strokeOpacity="0.5"
          />
          <path d="M294 148L366 182L464 136M366 182V252" stroke="#E5C17B" strokeWidth="0.85" strokeOpacity="0.45" />
          {/* HEPA canopy rings */}
          <ellipse cx="236" cy="112" rx="34" ry="14" stroke="#E5C17B" strokeWidth="1.15" />
          <ellipse cx="380" cy="142" rx="30" ry="12" stroke="#38BDF8" strokeWidth="1.15" />
          <text x="88" y="48" fill="#38BDF8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            OT-01 · +5 Pa LAMINAR HEPA
          </text>
          <text x="336" y="68" fill="#E5C17B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            OT-02 · ISO CLASS 5
          </text>
          <text x="90" y="302" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            CLEAN CORRIDOR  /  TWIN SURGICAL CORE
          </text>
        </svg>
      )}
    </div>
  );
}
