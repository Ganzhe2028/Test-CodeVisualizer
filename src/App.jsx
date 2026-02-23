import { useEffect, useState } from 'react';
import { ArrowDown, RotateCcw } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform
} from 'framer-motion';
import MacroTopology from './MacroTopology';
import AstCode from './AstCode';
import MemorySnapshot from './MemorySnapshot';
import { mockData } from './mockData';
import {
  MAX_Z_DEPTH,
  MIN_Z_DEPTH,
  clampDepth,
  depthToSnapshotIndex,
  getSnapshotAtDepth
} from './depthMapping';

const SCROLL_MULTIPLIER = 1.5;
const BUTTON_STEP = 180;
const LINE_DELTA_PX = 16;

function normalizeWheelDelta(event) {
  if (event.deltaMode === 1) {
    return event.deltaY * LINE_DELTA_PX;
  }

  if (event.deltaMode === 2) {
    return event.deltaY * window.innerHeight;
  }

  return event.deltaY;
}

function deriveSceneState(zDepth) {
  const normalizedDepth = clampDepth(zDepth);
  const activeStepIndex = depthToSnapshotIndex(normalizedDepth);
  const snapshot = getSnapshotAtDepth(normalizedDepth, mockData.l3_memory_snapshots);

  return {
    zDepth: normalizedDepth,
    activeStepIndex,
    snapshot,
    activeLine: snapshot?.activeLine ?? -1
  };
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const rawZ = useMotionValue(MIN_Z_DEPTH);
  const smoothZ = useSpring(rawZ, {
    damping: reducedMotion ? 45 : 34,
    stiffness: reducedMotion ? 220 : 180,
    mass: reducedMotion ? 0.7 : 0.5
  });

  const [sceneState, setSceneState] = useState(() => deriveSceneState(MIN_Z_DEPTH));

  useEffect(() => {
    let rafId = null;
    let accumulatedDelta = 0;

    const handleWheel = (event) => {
      event.preventDefault();
      accumulatedDelta += normalizeWheelDelta(event);

      if (rafId !== null) {
        return;
      }

      rafId = requestAnimationFrame(() => {
        const nextDepth = clampDepth(rawZ.get() + accumulatedDelta * SCROLL_MULTIPLIER);
        accumulatedDelta = 0;
        rawZ.set(nextDepth);
        rafId = null;
      });
    };

    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener('wheel', handleWheel);
    };
  }, [rawZ]);

  useMotionValueEvent(smoothZ, 'change', (latest) => {
    setSceneState(deriveSceneState(latest));
  });

  const hintOpacity = useTransform(smoothZ, [0, 280], [1, 0]);
  const progressScaleX = useTransform(smoothZ, [MIN_Z_DEPTH, MAX_Z_DEPTH], [0, 1]);

  const adjustDepth = (offset) => {
    rawZ.set(clampDepth(rawZ.get() + offset));
  };

  const resetDepth = () => {
    rawZ.set(MIN_Z_DEPTH);
  };

  return (
    <div className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-[#FAFAFA]">
      <MacroTopology smoothZ={smoothZ} reducedMotion={reducedMotion} />
      <AstCode
        smoothZ={smoothZ}
        activeLine={sceneState.activeLine}
        snapshot={sceneState.snapshot}
        reducedMotion={reducedMotion}
      />
      <MemorySnapshot
        smoothZ={smoothZ}
        snapshot={sceneState.snapshot}
        reducedMotion={reducedMotion}
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-40 h-1 bg-black/5">
        <motion.div
          style={{ scaleX: progressScaleX, transformOrigin: '0% 50%' }}
          className="h-full bg-slate-500"
        />
      </div>

      <div className="pointer-events-none absolute left-1/2 top-5 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-black/5 bg-white px-4 py-2 text-xs font-medium tracking-[0.1em] text-gray-500 shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
        <ArrowDown size={14} />
        <span>Depth:</span>
        <span className="font-mono text-gray-700">{Math.round(sceneState.zDepth)}</span>
        <span>/ {MAX_Z_DEPTH}</span>
      </div>

      <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 sm:bottom-8">
        <button
          type="button"
          onClick={() => adjustDepth(-BUTTON_STEP)}
          className="rounded-xl border border-black/10 bg-white px-3 py-2 text-sm text-gray-700 shadow-[0_4px_24px_rgba(0,0,0,0.05)] transition hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => adjustDepth(BUTTON_STEP)}
          className="rounded-xl border border-black/10 bg-white px-3 py-2 text-sm text-gray-700 shadow-[0_4px_24px_rgba(0,0,0,0.05)] transition hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
        >
          Forward
        </button>
        <button
          type="button"
          onClick={resetDepth}
          className="inline-flex items-center gap-1 rounded-xl border border-black/10 bg-white px-3 py-2 text-sm text-gray-700 shadow-[0_4px_24px_rgba(0,0,0,0.05)] transition hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      <motion.div
        style={{ opacity: hintOpacity }}
        className="pointer-events-none absolute bottom-20 left-1/2 z-20 -translate-x-1/2 font-mono text-[0.68rem] uppercase tracking-[0.28em] text-gray-400 sm:bottom-24"
      >
        Scroll To Explore
      </motion.div>

      <div className="pointer-events-none absolute right-3 top-[calc(100%-3rem)] z-20 rounded-lg bg-white/80 px-2 py-1 font-mono text-[10px] text-gray-500 shadow-[0_4px_18px_rgba(0,0,0,0.06)] sm:right-8 sm:top-[calc(100%-4.5rem)]">
        Step {sceneState.activeStepIndex}
      </div>
    </div>
  );
}
