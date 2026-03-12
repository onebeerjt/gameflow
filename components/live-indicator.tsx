'use client';

import { motion } from 'framer-motion';

export function LiveIndicator() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-red-400/45 bg-red-500/10 px-2.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-red-300">
      <motion.span
        className="h-2 w-2 rounded-full bg-red-500"
        animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.15, 0.9] }}
        transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut' }}
      />
      LIVE
    </div>
  );
}
