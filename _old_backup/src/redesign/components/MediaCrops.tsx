import { useState } from 'react';
import { Building2 } from 'lucide-react';

export type RealPortraitId = 'prasad' | 'vivek' | 'aditya' | 'kalpesh';

export type RealProjectImageId =
  | 'suresh-matre'
  | 'binar-hospital'
  | 'jogeshwari-redev'
  | 'chembur-conversion';

export type BuiltInCoverId =
  | 'blueprint'
  | 'healing'
  | 'licenses'
  | 'zoning'
  | 'modular-ot'
  | 'digital-ot'
  | 'layout-mistakes'
  | 'fire-safety'
  | 'timeline'
  | 'nature-view';

interface PortraitCropSpec {
  src: string;
  viewBox: string;
  imgW: number;
  imgH: number;
}

/**
 * Exact SVG viewBox crops from the founder's real archora.in About screenshot
 * (/assets/aistudio/image_a5eeefd9.png, 1283x840) keeping faces & suits crisp
 * while cropping out all baked-in screenshot labels.
 */
const PORTRAIT_CROPS: Record<RealPortraitId, PortraitCropSpec> = {
  prasad: {
    src: '/assets/aistudio/image_a5eeefd9.png',
    viewBox: '242 268 230 278',
    imgW: 1283,
    imgH: 840,
  },
  vivek: {
    src: '/assets/aistudio/image_a5eeefd9.png',
    viewBox: '495 268 232 262',
    imgW: 1283,
    imgH: 840,
  },
  aditya: {
    src: '/assets/aistudio/image_a5eeefd9.png',
    viewBox: '749 268 232 224',
    imgW: 1283,
    imgH: 840,
  },
  kalpesh: {
    src: '/assets/aistudio/image_a5eeefd9.png',
    viewBox: '1002 268 232 224',
    imgW: 1283,
    imgH: 840,
  },
};

interface LeaderPortraitProps {
  id: RealPortraitId;
  name: string;
  className?: string;
}

export function LeaderPortrait({ id, name, className = '' }: LeaderPortraitProps) {
  const spec = PORTRAIT_CROPS[id];
  return (
    <div className={`relative overflow-hidden bg-[#0a1224] ${className}`}>
      <svg
        viewBox={spec.viewBox}
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        role="img"
        aria-label={`Portrait of ${name}`}
      >
        <image
          href={spec.src}
          x="0"
          y="0"
          width={spec.imgW}
          height={spec.imgH}
        />
      </svg>
      {/* Subtle luxury obsidian vignette blending portrait smoothly into dark glass cards */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,8,17,0.04) 0%, rgba(5,8,17,0) 58%, rgba(5,8,17,0.88) 100%)',
        }}
      />
    </div>
  );
}

interface CoverCropSpec {
  src: string;
  viewBox: string;
  imgW: number;
  imgH: number;
}

export const BUILT_IN_COVERS: Record<BuiltInCoverId, { label: string; spec: CoverCropSpec }> = {
  blueprint: {
    label: 'Hospital Isometric Blueprint',
    spec: {
      src: '/assets/aistudio/image_d44d0796.png',
      viewBox: '132 74 644 446',
      imgW: 1666,
      imgH: 899,
    },
  },
  healing: {
    label: 'Twilight Healing Campus',
    spec: {
      src: '/assets/aistudio/download_e182bc32.jpg',
      viewBox: '455 106 889 522',
      imgW: 1344,
      imgH: 756,
    },
  },
  licenses: {
    label: 'Hospital Compliance Desk',
    spec: {
      src: '/assets/aistudio/image_d44d0796.png',
      viewBox: '568 614 414 212',
      imgW: 1666,
      imgH: 899,
    },
  },
  zoning: {
    label: 'Clinical Procedure Zoning',
    spec: {
      src: '/assets/aistudio/image_d44d0796.png',
      viewBox: '1008 614 414 212',
      imgW: 1666,
      imgH: 899,
    },
  },
  'modular-ot': {
    label: 'Hospital Patient Care & OT',
    spec: {
      src: '/assets/aistudio/image_a5cfb5ce.png',
      viewBox: '55 460 413 214',
      imgW: 1451,
      imgH: 940,
    },
  },
  'digital-ot': {
    label: 'Digitally Integrated OT Suite',
    spec: {
      src: '/assets/aistudio/image_a5cfb5ce.png',
      viewBox: '492 460 414 214',
      imgW: 1451,
      imgH: 940,
    },
  },
  'layout-mistakes': {
    label: 'Sunlit Hospital Atrium',
    spec: {
      src: '/assets/aistudio/image_a5cfb5ce.png',
      viewBox: '930 460 414 214',
      imgW: 1451,
      imgH: 940,
    },
  },
  'fire-safety': {
    label: 'Hospital Exit Corridor & Safety',
    spec: {
      src: '/assets/aistudio/image_a7674e42.png',
      viewBox: '94 152 412 212',
      imgW: 1563,
      imgH: 817,
    },
  },
  timeline: {
    label: 'Daylight Clinical Corridor',
    spec: {
      src: '/assets/aistudio/image_a7674e42.png',
      viewBox: '534 152 414 212',
      imgW: 1563,
      imgH: 817,
    },
  },
  'nature-view': {
    label: 'Biophilic Recovery Suite',
    spec: {
      src: '/assets/aistudio/image_a7674e42.png',
      viewBox: '974 152 412 212',
      imgW: 1563,
      imgH: 817,
    },
  },
};

export const BUILT_IN_COVER_KEYS = Object.keys(BUILT_IN_COVERS) as BuiltInCoverId[];

interface JournalCoverProps {
  coverId?: BuiltInCoverId;
  customImageUrl?: string;
  alt: string;
  className?: string;
}

export function JournalCover({
  coverId = 'blueprint',
  customImageUrl,
  alt,
  className = '',
}: JournalCoverProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (customImageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#081022] ${className}`}>
        <img
          src={customImageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,8,17,0) 55%, rgba(5,8,17,0.58) 100%)',
          }}
        />
      </div>
    );
  }

  const entry = BUILT_IN_COVERS[coverId];
  if (!entry) {
    return (
      <div className={`relative overflow-hidden bg-gradient-to-br from-[#0b152d] to-[#050811] flex items-center justify-center ${className}`}>
        <Building2 className="w-10 h-10 text-[#E5C17B]/40" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#081022] ${className}`}>
      <svg
        viewBox={entry.spec.viewBox}
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]"
        role="img"
        aria-label={alt}
      >
        <image
          href={entry.spec.src}
          x="0"
          y="0"
          width={entry.spec.imgW}
          height={entry.spec.imgH}
        />
      </svg>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,8,17,0) 58%, rgba(5,8,17,0.52) 100%)',
        }}
      />
    </div>
  );
}

/**
 * Exact clean SVG viewBox crops of ARCHORA's 4 real projects from the founder's
 * uploaded screenshots—zero baked-in text, badges, or UI artifacts.
 */
const PROJECT_PHOTO_CROPS: Record<RealProjectImageId, CoverCropSpec> = {
  'suresh-matre': {
    src: '/assets/aistudio/image_4813ce65.png',
    viewBox: '705 212 755 276',
    imgW: 1782,
    imgH: 924,
  },
  'binar-hospital': {
    src: '/assets/aistudio/image_d44d0796.png',
    viewBox: '1008 614 414 212',
    imgW: 1666,
    imgH: 899,
  },
  'jogeshwari-redev': {
    src: '/assets/aistudio/image_4813ce65.png',
    viewBox: '625 632 420 124',
    imgW: 1782,
    imgH: 924,
  },
  'chembur-conversion': {
    src: '/assets/aistudio/image_a7674e42.png',
    viewBox: '94 152 412 212',
    imgW: 1563,
    imgH: 817,
  },
};

interface ProjectPhotoProps {
  id: RealProjectImageId;
  alt: string;
  className?: string;
  overlayClassName?: string;
}

export function ProjectPhoto({
  id,
  alt,
  className = '',
  overlayClassName = '',
}: ProjectPhotoProps) {
  const spec = PROJECT_PHOTO_CROPS[id];
  return (
    <div className={`relative overflow-hidden bg-[#081529] ${className}`}>
      <svg
        viewBox={spec.viewBox}
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        role="img"
        aria-label={alt}
      >
        <image
          href={spec.src}
          x="0"
          y="0"
          width={spec.imgW}
          height={spec.imgH}
        />
      </svg>
      {overlayClassName && (
        <div className={`pointer-events-none absolute inset-0 ${overlayClassName}`} />
      )}
    </div>
  );
}

