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
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#0B2545]/55 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="masterplan-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1060px] max-h-[92svh] overflow-y-auto bg-white rounded-md border border-[#DCE4EF] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 px-5 sm:px-8 pt-5 pb-4 border-b border-[#DCE4EF] bg-[#F4F7FB]">
              <div>
                <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0F4C9C]">
                  Interactive CAD &amp; BIM Preview
                </div>
                <h2
                  id="masterplan-modal-title"
                  className="mt-1 text-[1.45rem] sm:text-[1.75rem] font-bold tracking-[-0.02em] text-[#0B2545]"
                >
                  Healthcare Masterplan Layout Explorer
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded border border-[#DCE4EF] bg-white text-[#475569] hover:border-[#0F4C9C] hover:text-[#0B2545] transition-colors cursor-pointer shrink-0"
                aria-label="Close masterplan explorer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Preset Tabs */}
            <div className="px-5 sm:px-8 pt-4 flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-2">
              {MASTERPLAN_PRESETS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPresetIndex(idx)}
                  className={`px-4 py-2 rounded text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    idx === presetIndex
                      ? 'bg-[#0B2545] border-[#0B2545] text-white'
                      : 'bg-[#F4F7FB] border-[#DCE4EF] text-[#334155] hover:border-[#0F4C9C]'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Main Viewport Split */}
            <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Architectural Blueprint Viewport */}
              <div className="lg:col-span-8 rounded border border-[#C6D8EC] bg-[#0B2545] blueprint-grid-light p-4 sm:p-5 relative overflow-hidden min-h-[260px] sm:min-h-[340px] flex flex-col justify-between">
                <div className="flex items-center justify-between gap-3 text-[11.5px] font-mono text-slate-300">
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
                      {layers.grid && (
                        <g stroke="#93C5FD" strokeOpacity="0.22" strokeWidth="0.8">
                          {[0, 46, 92, 138, 184, 230, 276, 322, 368, 414, 460].map((x) => (
                            <line key={`gx-${x}`} x1={x} y1="20" x2={x} y2="280" />
                          ))}
                          {[20, 60, 100, 140, 180, 220, 260].map((y) => (
                            <line key={`gy-${y}`} x1="0" y1={y} x2="460" y2={y} />
                          ))}
                        </g>
                      )}

                      <rect
                        x="36"
                        y="56"
                        width="388"
                        height="196"
                        rx="6"
                        fill="#0F3057"
                        fillOpacity="0.86"
                        stroke="#FFFFFF"
                        strokeOpacity="0.8"
                        strokeWidth="1.6"
                      />

                      {layers.zoning && (
                        <g>
                          <rect
                            x="54"
                            y="76"
                            width={preset.id === 'college' ? '156' : '128'}
                            height="156"
                            rx="4"
                            fill="#38BDF8"
                            fillOpacity="0.22"
                            stroke="#7DD3FC"
                            strokeWidth="1.4"
                          />
                          <rect
                            x={preset.id === 'college' ? '224' : '198'}
                            y="76"
                            width="104"
                            height="96"
                            rx="4"
                            fill="#FFFFFF"
                            fillOpacity="0.16"
                            stroke="#FFFFFF"
                            strokeWidth="1.4"
                          />
                          <rect
                            x={preset.id === 'college' ? '224' : '198'}
                            y="186"
                            width="208"
                            height="46"
                            rx="4"
                            fill="#93C5FD"
                            fillOpacity="0.16"
                            stroke="#93C5FD"
                            strokeWidth="1.1"
                          />
                          <rect
                            x={preset.id === 'college' ? '342' : '318'}
                            y="76"
                            width={preset.id === 'college' ? '64' : '88'}
                            height="96"
                            rx="4"
                            fill="#0369A1"
                            fillOpacity="0.35"
                            stroke="#BAE6FD"
                            strokeWidth="1.1"
                          />
                        </g>
                      )}

                      <g transform="translate(0, -24)">
                        <rect
                          x={preset.id === 'diagnostics' ? '76' : '206'}
                          y="84"
                          width={preset.id === 'diagnostics' ? '132' : '178'}
                          height="84"
                          rx="4"
                          fill="#0B2545"
                          fillOpacity="0.6"
                          stroke="#93C5FD"
                          strokeWidth="1.35"
                        />
                        <line
                          x1={preset.id === 'diagnostics' ? '76' : '206'}
                          y1="84"
                          x2={preset.id === 'diagnostics' ? '76' : '206'}
                          y2="108"
                          stroke="#93C5FD"
                          strokeOpacity="0.6"
                        />
                        <line
                          x1={preset.id === 'diagnostics' ? '208' : '384'}
                          y1="84"
                          x2={preset.id === 'diagnostics' ? '208' : '384'}
                          y2="108"
                          stroke="#93C5FD"
                          strokeOpacity="0.6"
                        />
                      </g>

                      {layers.mep && (
                        <g>
                          <circle cx="192" cy="148" r="8" fill="#38BDF8" fillOpacity="0.3" stroke="#BAE6FD" strokeWidth="1.4" />
                          <circle cx="312" cy="148" r="8" fill="#FFFFFF" fillOpacity="0.28" stroke="#FFFFFF" strokeWidth="1.4" />
                          <path d="M192 148H312M252 92V210" stroke="#7DD3FC" strokeWidth="1.2" strokeDasharray="5 4" />
                        </g>
                      )}

                      {layers.flow && (
                        <g>
                          <path
                            d="M22 150H134V112H260V128H422"
                            stroke="#FFFFFF"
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

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/15">
                  <div className="flex items-center gap-3">
                    <Layers className="w-4 h-4 text-[#93C5FD] shrink-0" />
                    <label htmlFor="tilt-range" className="text-[12px] text-slate-200 whitespace-nowrap">
                      Elevation Tilt
                    </label>
                    <input
                      id="tilt-range"
                      type="range"
                      min={0}
                      max={48}
                      value={tilt}
                      onChange={(e) => setTilt(Number(e.target.value))}
                      className="w-28 accent-[#93C5FD] cursor-pointer"
                    />
                    <button
                      type="button"
                      onClick={() => setTilt(28)}
                      className="text-slate-300 hover:text-white cursor-pointer"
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
                        ['flow', 'Clean/Dirty Flow'],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleLayer(key)}
                        className={`px-2.5 py-1 rounded text-[11.5px] font-medium border transition-colors cursor-pointer ${
                          layers[key]
                            ? 'border-[#93C5FD] bg-white/15 text-white'
                            : 'border-white/20 bg-transparent text-slate-300 hover:text-white'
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
                  <h3 className="text-[1.2rem] font-bold text-[#0B2545]">{preset.name}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569]">
                    {preset.subtitle}
                  </p>

                  <dl className="mt-5 space-y-3 border-t border-[#DCE4EF] pt-5 text-[13.5px]">
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#64748B]">Built-Up Area</dt>
                      <dd className="font-semibold text-[#0B2545] tabular-nums">{preset.area}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#64748B]">Capacity</dt>
                      <dd className="font-semibold text-[#0B2545] tabular-nums">{preset.capacity}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#64748B]">Compliance</dt>
                      <dd className="font-medium text-[#0F4C9C] text-right">{preset.compliance}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 pt-5 border-t border-[#DCE4EF]">
                    <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#64748B] mb-3">
                      Spatial Program Allocation
                    </div>
                    <div className="space-y-2.5">
                      {preset.zones.map((zone) => (
                        <div key={zone.name} className="flex items-center justify-between gap-3 text-[13px]">
                          <span className="flex items-center gap-2 text-[#334155]">
                            <span
                              className="w-2.5 h-2.5 rounded-sm shrink-0"
                              style={{ backgroundColor: zone.color }}
                            />
                            {zone.name}
                          </span>
                          <span className="font-mono text-[#64748B] tabular-nums">{zone.share}</span>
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
                  className="btn-primary w-full inline-flex items-center justify-center gap-2 rounded px-5 py-3 text-[13.5px] font-semibold cursor-pointer"
                >
                  <span>Request Custom Layout Study</span>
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
