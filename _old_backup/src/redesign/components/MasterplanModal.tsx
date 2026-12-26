import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers, ArrowRight, RotateCcw } from 'lucide-react';
import { MASTERPLAN_PRESETS } from '../data/archoraData';

interface MasterplanModalProps {
  open: boolean;
  onClose: () => void;
  onRequestMasterplan: (facilityType: string) => void;
}

interface LayerState {
  grid: boolean;
  zoning: boolean;
  mep: boolean;
  flow: boolean;
}

export function MasterplanModal({
  open,
  onClose,
  onRequestMasterplan,
}: MasterplanModalProps) {
  const [presetIndex, setPresetIndex] = useState(0);
  const [tilt, setTilt] = useState(28);
  const [layers, setLayers] = useState<LayerState>({
    grid: true,
    zoning: true,
    mep: true,
    flow: false,
  });

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const preset = MASTERPLAN_PRESETS[presetIndex];

  const toggleLayer = (key: keyof LayerState) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const mapPresetToFacility = () => {
    if (preset.id === 'college') return 'Medical College';
    if (preset.id === 'diagnostics') return 'Diagnostic Lab';
    return 'Hospital';
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#030916]/85 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="masterplan-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1080px] max-h-[92svh] overflow-y-auto glass-panel rounded-2xl sm:rounded-3xl border border-[#E5C17B]/25 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 px-4 sm:px-8 pt-5 sm:pt-6 pb-4 sm:pb-5 border-b border-white/[0.08]">
              <div>
                <div className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#38BDF8]">
                  Interactive CAD &amp; BIM Preview
                </div>
                <h2
                  id="masterplan-modal-title"
                  className="mt-1.5 text-[1.45rem] sm:text-[1.8rem] font-bold tracking-[-0.02em] text-white"
                >
                  3D Healthcare Masterplan Explorer
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 hover:border-[#E5C17B]/50 hover:text-white transition-colors cursor-pointer shrink-0"
                aria-label="Close 3D masterplan explorer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Preset Tabs */}
            <div className="px-4 sm:px-8 pt-4 sm:pt-5 flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-2 pb-1 sm:pb-0">
              {MASTERPLAN_PRESETS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPresetIndex(idx)}
                  className={`px-3.5 sm:px-4 py-2 rounded-xl text-[12.5px] sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    idx === presetIndex
                      ? 'bg-[#E5C17B]/15 border-[#E5C17B]/55 text-[#F4DEAB]'
                      : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Main Viewport Split */}
            <div className="p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
              {/* Interactive Isometric Viewport */}
              <div className="lg:col-span-8 rounded-2xl border border-sky-200/16 bg-[#061224] cad-grid-fine p-3.5 sm:p-5 relative overflow-hidden min-h-[250px] sm:min-h-[340px] flex flex-col justify-between">
                <div className="flex items-center justify-between gap-3 text-[11.5px] font-mono text-slate-400">
                  <span>{preset.levels}</span>
                  <span>Tilt {tilt}°</span>
                </div>

                <div className="flex-1 flex items-center justify-center py-4 perspective-[1100px]">
                  <div
                    className="transition-transform duration-300 ease-out w-full max-w-[460px]"
                    style={{
                      transform: `rotateX(${tilt}deg) rotateZ(-22deg)`,
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    <svg viewBox="0 0 460 300" className="w-full h-auto overflow-visible" fill="none">
                      {/* Base structural grid */}
                      {layers.grid && (
                        <g stroke="#38BDF8" strokeOpacity="0.24" strokeWidth="0.8">
                          {[0, 46, 92, 138, 184, 230, 276, 322, 368, 414, 460].map((x) => (
                            <line key={`gx-${x}`} x1={x} y1="20" x2={x} y2="280" />
                          ))}
                          {[20, 60, 100, 140, 180, 220, 260].map((y) => (
                            <line key={`gy-${y}`} x1="0" y1={y} x2="460" y2={y} />
                          ))}
                        </g>
                      )}

                      {/* Site Podium Footprint */}
                      <rect
                        x="36"
                        y="56"
                        width="388"
                        height="196"
                        rx="12"
                        fill="#0a1326"
                        fillOpacity="0.82"
                        stroke="#E5C17B"
                        strokeOpacity="0.65"
                        strokeWidth="1.6"
                      />

                      {/* Clinical Zoning Blocks */}
                      {layers.zoning && (
                        <g>
                          <rect
                            x="54"
                            y="76"
                            width={preset.id === 'college' ? '156' : '128'}
                            height="156"
                            rx="6"
                            fill="#38BDF8"
                            fillOpacity="0.16"
                            stroke="#38BDF8"
                            strokeWidth="1.4"
                          />
                          <rect
                            x={preset.id === 'college' ? '224' : '198'}
                            y="76"
                            width="104"
                            height="96"
                            rx="6"
                            fill="#E5C17B"
                            fillOpacity="0.18"
                            stroke="#E5C17B"
                            strokeWidth="1.4"
                          />
                          <rect
                            x={preset.id === 'college' ? '224' : '198'}
                            y="186"
                            width="208"
                            height="46"
                            rx="6"
                            fill="#94A3B8"
                            fillOpacity="0.14"
                            stroke="#94A3B8"
                            strokeWidth="1.1"
                          />
                          <rect
                            x={preset.id === 'college' ? '342' : '318'}
                            y="76"
                            width={preset.id === 'college' ? '64' : '88'}
                            height="96"
                            rx="6"
                            fill="#38BDF8"
                            fillOpacity="0.09"
                            stroke="#E5C17B"
                            strokeOpacity="0.7"
                            strokeWidth="1.1"
                          />
                        </g>
                      )}

                      {/* Elevated Wireframe Upper Tower */}
                      <g transform="translate(0, -24)">
                        <rect
                          x={preset.id === 'diagnostics' ? '76' : '206'}
                          y="84"
                          width={preset.id === 'diagnostics' ? '132' : '178'}
                          height="84"
                          rx="6"
                          fill="#091122"
                          fillOpacity="0.55"
                          stroke="#E5C17B"
                          strokeWidth="1.35"
                        />
                        <line
                          x1={preset.id === 'diagnostics' ? '76' : '206'}
                          y1="84"
                          x2={preset.id === 'diagnostics' ? '76' : '206'}
                          y2="108"
                          stroke="#E5C17B"
                          strokeOpacity="0.55"
                        />
                        <line
                          x1={preset.id === 'diagnostics' ? '208' : '384'}
                          y1="84"
                          x2={preset.id === 'diagnostics' ? '208' : '384'}
                          y2="108"
                          stroke="#E5C17B"
                          strokeOpacity="0.55"
                        />
                      </g>

                      {/* MEP & MGPS Risers */}
                      {layers.mep && (
                        <g>
                          <circle cx="192" cy="148" r="8" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.4" />
                          <circle cx="312" cy="148" r="8" fill="#E5C17B" fillOpacity="0.25" stroke="#E5C17B" strokeWidth="1.4" />
                          <path d="M192 148H312M252 92V210" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="5 4" />
                        </g>
                      )}

                      {/* NABH Clean/Dirty Flow Paths */}
                      {layers.flow && (
                        <g>
                          <path
                            d="M22 150H134V112H260V128H422"
                            stroke="#F5E0B0"
                            strokeWidth="2"
                            strokeDasharray="6 4"
                            strokeLinecap="round"
                          />
                          <path
                            d="M424 218H198V252"
                            stroke="#38BDF8"
                            strokeWidth="2"
                            strokeDasharray="4 4"
                            strokeLinecap="round"
                          />
                        </g>
                      )}
                    </svg>
                  </div>
                </div>

                {/* Controls Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/[0.08]">
                  <div className="flex items-center gap-3">
                    <Layers className="w-4 h-4 text-[#E5C17B] shrink-0" />
                    <label htmlFor="tilt-range" className="text-[12px] text-slate-300 whitespace-nowrap">
                      Elevation Tilt
                    </label>
                    <input
                      id="tilt-range"
                      type="range"
                      min={0}
                      max={48}
                      value={tilt}
                      onChange={(e) => setTilt(Number(e.target.value))}
                      className="w-28 accent-[#E5C17B] cursor-pointer"
                    />
                    <button
                      type="button"
                      onClick={() => setTilt(28)}
                      className="text-slate-400 hover:text-white cursor-pointer"
                      aria-label="Reset camera tilt"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {(
                      [
                        ['grid', 'Grid'],
                        ['zoning', 'Zoning'],
                        ['mep', 'MEP & MGPS'],
                        ['flow', 'NABH Flow'],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleLayer(key)}
                        className={`px-2.5 py-1 rounded-lg text-[11.5px] font-medium border transition-colors cursor-pointer ${
                          layers[key]
                            ? 'border-[#38BDF8]/55 bg-[#38BDF8]/15 text-[#7DD3FC]'
                            : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Specification Panel */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="text-[1.2rem] font-bold text-white">{preset.name}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-slate-400">
                    {preset.subtitle}
                  </p>

                  <dl className="mt-5 space-y-3 border-t border-white/[0.08] pt-5 text-[13.5px]">
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Built-Up Area</dt>
                      <dd className="font-semibold text-white tabular-nums">{preset.area}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Capacity</dt>
                      <dd className="font-semibold text-white tabular-nums">{preset.capacity}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Compliance</dt>
                      <dd className="font-medium text-[#38BDF8] text-right">{preset.compliance}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 pt-5 border-t border-white/[0.08]">
                    <div className="text-[11.5px] uppercase tracking-[0.12em] text-slate-400 mb-3">
                      Spatial Program Allocation
                    </div>
                    <div className="space-y-2.5">
                      {preset.zones.map((zone) => (
                        <div key={zone.name} className="flex items-center justify-between gap-3 text-[13px]">
                          <span className="flex items-center gap-2 text-slate-300">
                            <span
                              className="w-2.5 h-2.5 rounded-sm shrink-0"
                              style={{ backgroundColor: zone.color }}
                            />
                            {zone.name}
                          </span>
                          <span className="font-mono text-slate-400 tabular-nums">{zone.share}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestMasterplan(mapPresetToFacility());
                  }}
                  className="btn-gold w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold cursor-pointer"
                >
                  <span>Request Custom 3D Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
