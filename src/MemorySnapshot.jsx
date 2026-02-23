import { motion, useTransform } from 'framer-motion';

function ListValue({ label, value }) {
  return (
    <div className="rounded-xl border border-black/5 bg-white p-3">
      <div className="mb-1 text-xs font-semibold uppercase tracking-[0.1em] text-gray-500">{label}</div>
      <div className="font-mono text-sm text-gray-800">{value}</div>
    </div>
  );
}

export default function MemorySnapshot({ smoothZ, snapshot, reducedMotion }) {
  const startOffset = reducedMotion ? 8 : 24;
  const opacity = useTransform(smoothZ, [1800, 2000], [0, 1]);
  const y = useTransform(smoothZ, [1800, 2000], [startOffset, 0]);

  return (
    <motion.aside
      aria-label="Runtime memory state"
      style={{ opacity, y }}
      className="absolute z-20 right-3 top-3 w-[min(94vw,340px)] rounded-2xl border border-white/20 bg-white/70 p-4 shadow-[0_4px_24px_rgba(0,0,0,0.08)] backdrop-blur-md sm:right-8 sm:top-8 sm:p-5"
    >
      <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-[0.14em] text-gray-700">
        Memory State
      </h2>
      {snapshot ? (
        <div className="space-y-4">
          <p className="rounded-lg bg-slate-100 px-3 py-2 text-xs leading-relaxed text-slate-700">
            Line {snapshot.activeLine}: {snapshot.note}
          </p>
          <div className="grid grid-cols-3 gap-2">
            <ListValue label="i" value={snapshot.pointers.i} />
            <ListValue label="j" value={snapshot.pointers.j} />
            <ListValue label="k" value={snapshot.pointers.k} />
          </div>
          <div className="space-y-2">
            {Object.entries(snapshot.arrays).map(([name, values]) => (
              <ListValue key={name} label={name} value={`[${values.join(', ')}]`} />
            ))}
          </div>
          <p className="text-xs text-gray-500">Step {snapshot.step}</p>
        </div>
      ) : (
        <p className="text-sm text-gray-500">No memory snapshot available.</p>
      )}
    </motion.aside>
  );
}
