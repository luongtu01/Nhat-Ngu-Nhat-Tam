import React, { useEffect, useState } from 'react';

const SNOWFALL_PAUSE_MS = 30_000;     // Nghỉ 30 giây giữa mỗi đợt
const SNOWFALL_DURATION_MS = 10_000;  // Tuyết rơi liên tục trong 10 giây
const SNOWFALL_FADE_OUT_MS = 1_400;   // Mờ dần êm ái ở 1.4 giây cuối trước khi ngừng

// 14 bông tuyết nhỏ, mỏng nhẹ, độ mờ dịu mắt và rơi nối tiếp nhau liên tục suốt 10 giây
const FLAKES = [
  { left: '8%',  size: 9,  delay: '0s',   dur: '5.4s', drift: '12px',  sway: '-7px', opacity: 0.42 },
  { left: '21%', size: 11, delay: '1.6s', dur: '5.9s', drift: '-11px', sway: '8px',  opacity: 0.46 },
  { left: '34%', size: 8,  delay: '0.7s', dur: '5.0s', drift: '10px',  sway: '-6px', opacity: 0.38 },
  { left: '47%', size: 10, delay: '2.4s', dur: '5.6s', drift: '-10px', sway: '7px',  opacity: 0.44 },
  { left: '61%', size: 9,  delay: '1.1s', dur: '5.3s', drift: '11px',  sway: '-8px', opacity: 0.42 },
  { left: '74%', size: 11, delay: '3.0s', dur: '6.0s', drift: '-12px', sway: '9px',  opacity: 0.46 },
  { left: '86%', size: 8,  delay: '0.4s', dur: '5.1s', drift: '10px',  sway: '-6px', opacity: 0.38 },
  { left: '94%', size: 9,  delay: '2.8s', dur: '5.5s', drift: '-9px',  sway: '7px',  opacity: 0.40 }
];

export function SnowfallPresencePulse() {
  const [burstKey, setBurstKey] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
      return undefined;
    }
    let waitTimer = null;
    let fadeTimer = null;
    let stopTimer = null;
    let active = true;

    const clearAllTimers = () => {
      if (waitTimer) clearTimeout(waitTimer);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (stopTimer) clearTimeout(stopTimer);
      waitTimer = null;
      fadeTimer = null;
      stopTimer = null;
    };

    const scheduleNextSnowfall = () => {
      if (!active) return;
      waitTimer = setTimeout(() => {
        if (!active) return;
        if (document.visibilityState === 'visible' && !document.querySelector('[role="dialog"]')) {
          setFadingOut(false);
          setBurstKey(Date.now());

          fadeTimer = setTimeout(() => {
            if (!active) return;
            setFadingOut(true);
          }, Math.max(0, SNOWFALL_DURATION_MS - SNOWFALL_FADE_OUT_MS));

          stopTimer = setTimeout(() => {
            if (!active) return;
            setBurstKey(0);
            setFadingOut(false);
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
      clearAllTimers();
    };
  }, []);

  if (!burstKey) return null;

  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className={`fixed inset-0 z-20 pointer-events-none select-none overflow-hidden transition-opacity duration-1000 ${
        fadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {FLAKES.map((f, idx) => (
        <span
          key={idx}
          className="nt-snowflake text-sky-300/80"
          style={{
            left: f.left,
            fontSize: `${f.size}px`,
            '--snow-delay': f.delay,
            '--snow-dur': f.dur,
            '--snow-drift': f.drift,
            '--snow-sway': f.sway,
            '--snow-opacity': f.opacity
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
