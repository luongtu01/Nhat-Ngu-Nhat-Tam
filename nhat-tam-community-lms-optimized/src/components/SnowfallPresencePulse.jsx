import React, { useEffect, useState } from 'react';

const SNOWFALL_PAUSE_MS = 60_000;   // Nghỉ đúng 1 phút
const SNOWFALL_DURATION_MS = 5_000; // Tuyết rơi đúng 5 giây

const FLAKES = [
  { left: '6%', size: 12, delay: '0s', dur: '4.4s', drift: '14px' },
  { left: '16%', size: 10, delay: '0.35s', dur: '4.3s', drift: '-12px' },
  { left: '27%', size: 14, delay: '0.15s', dur: '4.6s', drift: '18px' },
  { left: '38%', size: 11, delay: '0.5s', dur: '4.2s', drift: '-16px' },
  { left: '49%', size: 13, delay: '0.2s', dur: '4.5s', drift: '12px' },
  { left: '61%', size: 10, delay: '0.45s', dur: '4.3s', drift: '-14px' },
  { left: '72%', size: 14, delay: '0.1s', dur: '4.6s', drift: '16px' },
  { left: '83%', size: 11, delay: '0.4s', dur: '4.2s', drift: '-10px' },
  { left: '93%', size: 12, delay: '0.25s', dur: '4.5s', drift: '10px' }
];

export function SnowfallPresencePulse() {
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    let waitTimer = null;
    let stopTimer = null;
    let active = true;

    const scheduleNextSnowfall = () => {
      if (!active) return;
      waitTimer = setTimeout(() => {
        if (!active) return;
        if (document.visibilityState === 'visible') {
          setBurstKey(Date.now());
          stopTimer = setTimeout(() => {
            if (!active) return;
            setBurstKey(0);
            scheduleNextSnowfall();
          }, SNOWFALL_DURATION_MS);
        } else {
          scheduleNextSnowfall();
        }
      }, SNOWFALL_PAUSE_MS);
    };

    scheduleNextSnowfall();

    return () => {
      active = false;
      if (waitTimer) clearTimeout(waitTimer);
      if (stopTimer) clearTimeout(stopTimer);
    };
  }, []);

  if (!burstKey) return null;

  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className="fixed inset-0 z-20 pointer-events-none overflow-hidden"
    >
      {FLAKES.map((f, idx) => (
        <span
          key={idx}
          className="nt-snowflake text-sky-300/80 drop-shadow-xs"
          style={{
            left: f.left,
            fontSize: `${f.size}px`,
            '--snow-delay': f.delay,
            '--snow-dur': f.dur,
            '--snow-drift': f.drift
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
