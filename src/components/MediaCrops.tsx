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
 * (/assets/aistudio/image_a5eeefd9.webp, 1283x840) keeping faces & suits crisp
 * while cropping out all baked-in screenshot labels.
 */
const PORTRAIT_CROPS: Record<RealPortraitId, PortraitCropSpec> = {
  prasad: {
    src: '/assets/aistudio/image_a5eeefd9.webp',
    viewBox: '242 268 230 278',
    imgW: 1283,
    imgH: 840,
  },
  vivek: {
    src: '/assets/aistudio/image_a5eeefd9.webp',
    viewBox: '495 268 232 262',
    imgW: 1283,
    imgH: 840,
  },
  aditya: {
    src: '/assets/aistudio/image_a5eeefd9.webp',
    viewBox: '749 268 232 224',
    imgW: 1283,
    imgH: 840,
  },
  kalpesh: {
    src: '/assets/aistudio/image_a5eeefd9.webp',
    viewBox: '1002 268 232 224',
    imgW: 1283,
    imgH: 840,
  },
};

interface LeaderPortraitProps {
  id: RealPortraitId;
  customImageUrl?: string;
  name: string;
  className?: string;
}

export function LeaderPortrait({ id, customImageUrl, name, className = '' }: LeaderPortraitProps) {
  const [imgFailed, setImgFailed] = useState(false);
  if (customImageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#EDF3FA] ${className}`}>
        <img
          src={customImageUrl}
          alt={`Portrait of ${name}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }
  const spec = PORTRAIT_CROPS[id] || PORTRAIT_CROPS.prasad;
  return (
    <div className={`relative overflow-hidden bg-[#EDF3FA] ${className}`}>
      <svg
        viewBox={spec.viewBox}
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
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
      src: '/assets/aistudio/image_d44d0796.webp',
      viewBox: '132 74 644 446',
      imgW: 1666,
      imgH: 899,
    },
  },
  healing: {
    label: 'Twilight Healing Campus',
    spec: {
      src: '/assets/aistudio/download_e182bc32.webp',
      viewBox: '455 106 889 522',
      imgW: 1344,
      imgH: 756,
    },
  },
  licenses: {
    label: 'Hospital Compliance Desk',
    spec: {
      src: '/assets/aistudio/image_d44d0796.webp',
      viewBox: '568 614 414 212',
      imgW: 1666,
      imgH: 899,
    },
  },
  zoning: {
    label: 'Clinical Procedure Zoning',
    spec: {
      src: '/assets/aistudio/image_d44d0796.webp',
      viewBox: '1008 614 414 212',
      imgW: 1666,
      imgH: 899,
    },
  },
  'modular-ot': {
    label: 'Hospital Patient Care & OT',
    spec: {
      src: '/assets/aistudio/image_a5cfb5ce.webp',
      viewBox: '55 460 413 214',
      imgW: 1451,
      imgH: 940,
    },
  },
  'digital-ot': {
    label: 'Digitally Integrated OT Suite',
    spec: {
      src: '/assets/aistudio/image_a5cfb5ce.webp',
      viewBox: '492 460 414 214',
      imgW: 1451,
      imgH: 940,
    },
  },
  'layout-mistakes': {
    label: 'Sunlit Hospital Atrium',
    spec: {
      src: '/assets/aistudio/image_a5cfb5ce.webp',
      viewBox: '930 460 414 214',
      imgW: 1451,
      imgH: 940,
    },
  },
  'fire-safety': {
    label: 'Hospital Exit Corridor & Safety',
    spec: {
      src: '/assets/aistudio/image_a7674e42.webp',
      viewBox: '94 152 412 212',
      imgW: 1563,
      imgH: 817,
    },
  },
  timeline: {
    label: 'Daylight Clinical Corridor',
    spec: {
      src: '/assets/aistudio/image_a7674e42.webp',
      viewBox: '534 152 414 212',
      imgW: 1563,
      imgH: 817,
    },
  },
  'nature-view': {
    label: 'Biophilic Recovery Suite',
    spec: {
      src: '/assets/aistudio/image_a7674e42.webp',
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
      <div className={`relative overflow-hidden bg-[#0E2442] ${className}`}>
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
              'linear-gradient(180deg, rgba(8,28,56,0) 58%, rgba(8,28,56,0.42) 100%)',
          }}
        />
      </div>
    );
  }

  const entry = BUILT_IN_COVERS[coverId];
  if (!entry) {
    return (
      <div className={`relative overflow-hidden bg-gradient-to-br from-[#0E2B52] to-[#081C38] flex items-center justify-center ${className}`}>
        <Building2 className="w-10 h-10 text-[#93C5FD]/45" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0E2442] ${className}`}>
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
            'linear-gradient(180deg, rgba(8,28,56,0) 60%, rgba(8,28,56,0.38) 100%)',
        }}
      />
    </div>
  );
}

/**
 * Exact clean SVG viewBox crops of ARCHORA's 4 real projects from the founder's
 * uploaded screenshots, zero baked-in text, badges, or UI artifacts.
 */
const PROJECT_PHOTO_CROPS: Record<RealProjectImageId, CoverCropSpec> = {
  'suresh-matre': {
    src: '/assets/aistudio/image_4813ce65.webp',
    viewBox: '705 212 755 276',
    imgW: 1782,
    imgH: 924,
  },
  'binar-hospital': {
    src: '/assets/aistudio/image_d44d0796.webp',
    viewBox: '1008 614 414 212',
    imgW: 1666,
    imgH: 899,
  },
  'jogeshwari-redev': {
    src: '/assets/aistudio/image_4813ce65.webp',
    viewBox: '625 632 420 124',
    imgW: 1782,
    imgH: 924,
  },
  'chembur-conversion': {
    src: '/assets/aistudio/image_a7674e42.webp',
    viewBox: '94 152 412 212',
    imgW: 1563,
    imgH: 817,
  },
};

interface ProjectPhotoProps {
  id: RealProjectImageId;
  customImageUrl?: string;
  alt: string;
  className?: string;
  overlayClassName?: string;
}

export function ProjectPhoto({
  id,
  customImageUrl,
  alt,
  className = '',
  overlayClassName = '',
}: ProjectPhotoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  if (customImageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0E2442] ${className}`}>
        <img
          src={customImageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        {overlayClassName && (
          <div className={`pointer-events-none absolute inset-0 ${overlayClassName}`} />
        )}
      </div>
    );
  }
  const spec = PROJECT_PHOTO_CROPS[id] || PROJECT_PHOTO_CROPS['suresh-matre'];
  return (
    <div className={`relative overflow-hidden bg-[#0E2442] ${className}`}>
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

