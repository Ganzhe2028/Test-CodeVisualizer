import { motion, useTransform } from 'framer-motion';
import { mockData } from './mockData';

export default function MacroTopology({ smoothZ, reducedMotion }) {
  const maxScale = reducedMotion ? 1.25 : 3;
  const scale = useTransform(smoothZ, [0, 800, 1000], [1, 2, maxScale]);
  const opacity = useTransform(smoothZ, [800, 1000], [1, 0]);

  return (
    <motion.section
      aria-label="Merge split topology"
      style={{ scale, opacity }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-4 sm:px-8 pointer-events-none"
    >
      {mockData.l1_topology.levels.map((level, rowIndex) => (
        <div
          key={rowIndex}
          className="flex w-full max-w-5xl flex-wrap items-center justify-center gap-4 sm:gap-8"
        >
          {level.map((group, groupIndex) => (
            <div
              key={`${rowIndex}-${groupIndex}`}
              className="rounded-2xl bg-white px-3 py-3 shadow-[0_4px_24px_rgba(0,0,0,0.08)] sm:px-4"
            >
              <div className="flex flex-wrap items-center justify-center gap-2">
                {group.map((value, itemIndex) => (
                  <div
                    key={`${rowIndex}-${groupIndex}-${itemIndex}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/5 bg-white text-sm font-semibold text-gray-800 sm:h-12 sm:w-12 sm:text-base"
                  >
                    {value}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </motion.section>
  );
}
