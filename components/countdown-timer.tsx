'use client';

import { useEffect, useMemo, useState } from 'react';
import { formatCountdown, getSecondsUntil } from '@/lib/date';

type Props = {
  startTime: string;
  compact?: boolean;
};

export function CountdownTimer({ startTime, compact = false }: Props) {
  const [secondsLeft, setSecondsLeft] = useState(() => getSecondsUntil(startTime));

  useEffect(() => {
    setSecondsLeft(getSecondsUntil(startTime));

    const timer = setInterval(() => {
      setSecondsLeft(getSecondsUntil(startTime));
    }, 1000);

    return () => clearInterval(timer);
  }, [startTime]);

  const label = useMemo(() => formatCountdown(secondsLeft), [secondsLeft]);

  return (
    <div
      className={`inline-flex items-center rounded-full border border-blue-400/40 bg-blue-500/10 px-2.5 py-1 font-semibold text-blue-200 ${
        compact ? 'text-[11px]' : 'text-xs'
      }`}
    >
      Starts in {label}
    </div>
  );
}
