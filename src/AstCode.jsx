import { useEffect, useRef } from 'react';
import { motion, useTransform } from 'framer-motion';
import { mockData } from './mockData';

function getLineClass(distance) {
  if (distance === 0) {
    return 'bg-slate-800 text-white shadow-[0_6px_20px_rgba(15,23,42,0.2)]';
  }

  if (distance === 1) {
    return 'bg-slate-100 text-slate-900';
  }

  if (distance === 2) {
    return 'bg-slate-50 text-slate-700';
  }

  return 'text-gray-700';
}

export default function AstCode({ smoothZ, activeLine, snapshot, reducedMotion }) {
  const lineRefs = useRef(new Map());
  const depthScale = reducedMotion ? [0.84, 1, 1, 0.98, 0.95] : [0.84, 1, 1, 0.96, 0.9];
  const depthOpacity = reducedMotion ? [0, 1, 1, 0.88] : [0, 1, 1, 0.75];
  const scale = useTransform(smoothZ, [800, 1000, 1800, 2000, 2800], depthScale);
  const opacity = useTransform(smoothZ, [800, 1000, 1800, 2000], depthOpacity);
  const x = useTransform(smoothZ, [1800, 2200, 3000], [0, -24, -64]);

  useEffect(() => {
    const activeLineNode = lineRefs.current.get(activeLine);
    if (!activeLineNode) {
      return;
    }

    activeLineNode.scrollIntoView({
      block: 'center',
      behavior: reducedMotion ? 'auto' : 'smooth'
    });
  }, [activeLine, reducedMotion]);

  return (
    <motion.section
      aria-label="Merge source code"
      style={{ scale, opacity, x }}
      className="absolute z-10 mx-3 w-[min(95vw,980px)] rounded-2xl border border-black/5 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.08)] sm:mx-4 lg:w-[min(58vw,860px)]"
    >
      <div className="border-b border-black/5 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-sans text-xs uppercase tracking-[0.18em] text-gray-500">Java Merge Method</p>
          <div className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[11px] text-slate-700">
            Step {snapshot?.step ?? 0} · Line {activeLine > 0 ? activeLine : '-'}
          </div>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-gray-600 sm:text-sm">
          {snapshot?.note ?? 'Scroll deeper to follow runtime updates step by step.'}
        </p>
      </div>
      <div className="max-h-[52vh] overflow-auto px-2 py-3 sm:max-h-[64vh] sm:px-4 sm:py-4">
        {mockData.l2_source_code.lines.map((line) => {
          const distance = activeLine > 0 ? Math.abs(activeLine - line.line) : 99;
          return (
            <div
              key={line.line}
              ref={(node) => {
                if (node) {
                  lineRefs.current.set(line.line, node);
                } else {
                  lineRefs.current.delete(line.line);
                }
              }}
              className={`grid grid-cols-[2.4rem_1fr] items-start rounded-lg px-2 py-1 font-mono text-[0.74rem] leading-relaxed transition-colors sm:grid-cols-[2.8rem_1fr] sm:text-[0.88rem] ${getLineClass(
                distance
              )}`}
            >
              <span className="select-none text-gray-400">{line.line}</span>
              <pre className="m-0 whitespace-pre-wrap break-words">{line.content}</pre>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
