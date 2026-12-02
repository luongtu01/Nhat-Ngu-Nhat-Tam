import React, { useEffect, useState } from 'react';

const FLAKES = [
  { left: '8%', size: 12, delay: '0s', dur: '3.6s', drift: '14px' },
  { left: '19%', size: 10, delay: '0.25s', dur: '3.9s', drift: '-12px' },
  { left: '31%', size: 14, delay: '0.1s', dur: '4.1s', drift: '18px' },
  { left: '44%', size: 11, delay: '0.4s', dur: '3.7s', drift: '-16px' },
  { left: '57%', size: 13, delay: '0.15s', dur: '4.0s', drift: '12px' },
  { left: '69%', size: 10, delay: '0.35s', dur: '3.8s', drift: '-14px' },
  { left: '81%', size: 14, delay: '0.05s', dur: '4.2s', drift: '16px' },
  { left: '92%', size: 11, delay: '0.3s', dur: '3.6s', drift: '-10px' }
];

export function SnowfallPresencePulse({ pulseId }) {
  const [visiblePulse, setVisiblePulse] = useState(0);

  useEffect(() => {
    if (!pulseId) return undefined;
    setVisiblePulse(pulseId);
    const timer = setTimeout(() => {
      setVisiblePulse(0);
    }, 4500);
    return () => clearTimeout(timer);
  }, [pulseId]);

  if (!visiblePulse) return null;

  return (
    <div
      key={visiblePulse}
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
