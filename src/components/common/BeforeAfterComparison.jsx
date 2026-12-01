import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Expand, MoveHorizontal, Play, X, Sparkles } from 'lucide-react';
import { usePrefersReducedMotion } from '../../utils/motionConfig';

const COMPARISON_SCENES = [
  {
    id: 'kitchen',
    label: 'Kitchen Cleaning',
    title: 'Chimney, Backsplash & Sink Degreasing',
    summary: 'Targeted steam and non-scratch pads break down sticky cooking oil residue along tiles, counters, and steel fixtures.',
    beforeImage: '/images/ba/kitchen-before.jpg',
    afterImage: '/images/ba/kitchen-after.jpg',
    isIllustrative: true,
    steps: ['Hood & backsplash degreasing', 'Grout line steam treatment', 'Sink & faucet descaling'],
  },
  {
    id: 'sofa',
    label: 'Sofa Cleaning',
    title: 'Upholstery Dust & Stain Extraction',
    summary: 'Deep dry HEPA vacuuming and controlled low-moisture fabric care lift embedded dust and surface dullness.',
    beforeImage: '/images/ba/sofa-before.jpg',
    afterImage: '/images/ba/sofa-after.jpg',
    isIllustrative: true,
    steps: ['Dry HEPA crevice extraction', 'Fabric-safe spot pre-treatment', 'Low-moisture lift & quick dry'],
  },
  {
    id: 'bathroom',
    label: 'Bathroom Cleaning',
    title: 'Hard-Water Descaling & Tile Restoration',
    summary: 'Dissolves soap scum and mineral scale on shower glass, chrome fittings, and ceramic wall tiles.',
    beforeImage: '/images/ba/bathroom-before.jpg',
    afterImage: '/images/ba/bathroom-after.jpg',
    isIllustrative: true,
    steps: ['Tile & grout scrubbing', 'Shower glass water-spot removal', 'Chrome fixture polishing'],
  },
  {
    id: 'floor',
    label: 'Floor Cleaning',
    title: 'Mechanised Floor Scrubbing & Buffing',
    summary: 'Restores natural sheen across hardwood, vitrified tile, and marble floors without leaving sticky residue.',
    beforeImage: '/images/ba/floor-before.jpg',
    afterImage: '/images/ba/floor-after.jpg',
    isIllustrative: true,
    steps: ['Dry grit HEPA vacuuming', 'Single-disc rotary scrub', 'Streak-free microfiber finish'],
  },
  {
    id: 'office',
    label: 'Office Cleaning',
    title: 'Workstation, Glass & Lobby Refresh',
    summary: 'Clears workstation dust, glass partition smudges, and high-footfall carpet marks after business hours.',
    beforeImage: '/images/ba/office-before.jpg',
    afterImage: '/images/ba/office-after.jpg',
    isIllustrative: true,
    steps: ['Desk & chair vacuuming', 'Glass partition detailing', 'Corridor & lobby floor scrub'],
  },
];

function SliderViewport({ scene, position, onChangePosition, onOpenFullscreen }) {
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback(
    (clientX) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      onChangePosition(Math.max(4, Math.min(96, pct)));
    },
    [onChangePosition]
  );

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onChangePosition((p) => Math.max(4, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      onChangePosition((p) => Math.min(96, p + 5));
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      data-cursor="Drag"
      className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-2xl bg-[#061C35] touch-none sm:aspect-[16/9]"
    >
      {/* After Image (Base layer) */}
      <img
        src={scene.afterImage}
        alt={`${scene.label} after deep cleaning`}
        className="pointer-events-none h-full w-full object-cover"
      />

      {/* Before Image (Clipped overlay) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={scene.beforeImage}
          alt={`${scene.label} before deep cleaning`}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#061C35]/85 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
        Before
      </span>
      <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#268C08]/95 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
        After
      </span>

      {/* Fullscreen button */}
      {onOpenFullscreen && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenFullscreen();
          }}
          aria-label="Open fullscreen comparison"
          className="absolute right-4 bottom-4 z-20 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-[#061C35] shadow-md transition-colors hover:bg-white"
        >
          <Expand className="h-4 w-4" />
        </button>
      )}

      {/* Divider line & accessible handle */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 z-10 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.4)]"
        style={{ left: `${position}%` }}
      >
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Before and after comparison slider for ${scene.label}`}
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          onKeyDown={handleKeyDown}
          className="pointer-events-auto absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-white bg-[#268C08] text-white shadow-lg transition-transform hover:scale-105 focus:ring-2 focus:ring-[#8CD923]"
        >
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfterComparison() {
  const [activeId, setActiveId] = useState(COMPARISON_SCENES[0].id);
  const [position, setPosition] = useState(50);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [processModalOpen, setProcessModalOpen] = useState(false);
  const reduced = usePrefersReducedMotion();
  const wrapperRef = useRef(null);
  const inView = useInView(wrapperRef, { once: true, amount: 0.35 });
  const hasNudgedRef = useRef(false);
  const userInteractedRef = useRef(false);

  const activeScene = COMPARISON_SCENES.find((s) => s.id === activeId) || COMPARISON_SCENES[0];

  // Smooth one-time discovery glide when scrolled into view
  useEffect(() => {
    if (reduced || !inView || hasNudgedRef.current || userInteractedRef.current) return;
    hasNudgedRef.current = true;
    let rafId = null;
    const start = performance.now();
    const duration = 1250;

    const step = (now) => {
      if (userInteractedRef.current) return;
      const t = Math.min(1, (now - start) / duration);
      // Smooth sine wave: 50 -> 62 -> 38 -> 50
      const offset = Math.sin(t * Math.PI * 2) * 12 * (1 - t * 0.25);
      setPosition(50 + offset);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setPosition(50);
      }
    };

    const delayId = setTimeout(() => {
      rafId = requestAnimationFrame(step);
    }, 280);

    return () => {
      clearTimeout(delayId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, reduced]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setFullscreenOpen(false);
        setProcessModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handlePositionChange = useCallback((next) => {
    userInteractedRef.current = true;
    setPosition(next);
  }, []);

  return (
    <div ref={wrapperRef} className="space-y-6">
      {/* Category Switcher */}
      <div
        role="tablist"
        aria-label="Before and after cleaning categories"
        className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:justify-center"
      >
        {COMPARISON_SCENES.map((scene) => {
          const active = scene.id === activeId;
          return (
            <button
              key={scene.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => {
                setActiveId(scene.id);
                setPosition(50);
              }}
              className={`relative shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? 'text-white'
                  : 'border border-[#E4E7EC] bg-white text-[#061C35] hover:border-[#268C08]/40 hover:bg-[#F0F9E7]/60'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="ba-active-tab"
                  transition={{ duration: reduced ? 0 : 0.25 }}
                  className="absolute inset-0 rounded-xl bg-[#061C35]"
                />
              )}
              <span className="relative z-10">{scene.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Slider Container */}
      <div className="overflow-hidden rounded-3xl border border-[#E4E7EC] bg-white p-3 shadow-sm sm:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScene.id}
            initial={reduced ? { opacity: 1 } : { opacity: 0.4 }}
            animate={{ opacity: 1 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0.4 }}
            transition={{ duration: 0.2 }}
          >
            <SliderViewport
              scene={activeScene}
              position={position}
              onChangePosition={handlePositionChange}
              onOpenFullscreen={() => setFullscreenOpen(true)}
            />
          </motion.div>
        </AnimatePresence>

        {/* Bottom Details Bar */}
        <div className="mt-5 flex flex-col justify-between gap-4 px-1 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-bold text-[#061C35] sm:text-xl">
                {activeScene.title}
              </h3>
              {activeScene.isIllustrative && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F0F9E7] px-2.5 py-0.5 text-[11px] font-medium text-[#155D08]">
                  <Sparkles className="h-3 w-3" />
                  Illustrative Standard Preview
                </span>
              )}
            </div>
            <p className="mt-1 max-w-2xl text-sm text-[#667085]">{activeScene.summary}</p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setPosition(88)}
                className="rounded-lg px-2.5 py-1.5 text-[#061C35] transition-colors hover:bg-white"
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setPosition(50)}
                className="rounded-lg bg-white px-2.5 py-1.5 text-[#268C08] shadow-xs"
              >
                50/50
              </button>
              <button
                type="button"
                onClick={() => setPosition(12)}
                className="rounded-lg px-2.5 py-1.5 text-[#061C35] transition-colors hover:bg-white"
              >
                After
              </button>
            </div>

            <button
              type="button"
              onClick={() => setProcessModalOpen(true)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] px-4 py-2 text-xs font-semibold text-[#061C35] transition-colors hover:border-[#268C08] hover:bg-[#F0F9E7] sm:text-sm"
            >
              <Play className="h-4 w-4 text-[#268C08]" />
              <span>View Cleaning Steps</span>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Preview Modal */}
      <AnimatePresence>
        {fullscreenOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeScene.label} fullscreen comparison`}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#061C35]/90 p-4 backdrop-blur-sm"
          >
            <div className="relative w-full max-w-5xl rounded-3xl bg-white p-4 shadow-2xl">
              <div className="mb-3 flex items-center justify-between px-1">
                <h4 className="font-display text-lg font-bold text-[#061C35]">
                  {activeScene.title}
                </h4>
                <button
                  type="button"
                  onClick={() => setFullscreenOpen(false)}
                  aria-label="Close fullscreen preview"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F7FA] text-[#061C35] hover:bg-[#E4E7EC]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <SliderViewport
                scene={activeScene}
                position={position}
                onChangePosition={setPosition}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cleaning Process Modal */}
      <AnimatePresence>
        {processModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeScene.label} cleaning process`}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#061C35]/80 p-4 backdrop-blur-sm"
            onClick={() => setProcessModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#268C08] uppercase">
                    {activeScene.label} Workflow
                  </span>
                  <h4 className="mt-1 font-display text-xl font-bold text-[#061C35]">
                    {activeScene.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setProcessModalOpen(false)}
                  aria-label="Close process modal"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F7FA] text-[#061C35]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm text-[#667085]">{activeScene.summary}</p>
              <ol className="mt-5 space-y-3">
                {activeScene.steps.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-center gap-3 rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] px-4 py-3 text-sm font-medium text-[#061C35]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#268C08] text-xs font-bold text-white">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
