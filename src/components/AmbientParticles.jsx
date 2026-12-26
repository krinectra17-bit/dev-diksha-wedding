import React, { useMemo } from 'react';

export default function AmbientParticles({
  dustCount = 14,
  petalCount = 6,
  showPetals = true,
  fixed = true,
}) {
  const dustSpecs = useMemo(
    () =>
      Array.from({ length: dustCount }, (_, i) => ({
        id: `dust-${i}`,
        left: `${(i * 37 + 11) % 98}%`,
        top: `${(i * 53 + 7) % 96}%`,
        size: 2.5 + (i % 3) * 1.2,
        duration: `${5 + (i % 5) * 1.3}s`,
        delay: `${(i % 7) * 0.6}s`,
        dx: `${(i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 5)}px`,
        dy: `${-14 - (i % 4) * 7}px`,
      })),
    [dustCount]
  );

  const petalSpecs = useMemo(
    () =>
      Array.from({ length: petalCount }, (_, i) => ({
        id: `petal-${i}`,
        left: `${(i * 43 + 5) % 96}%`,
        size: 10 + (i % 3) * 3,
        duration: `${10 + (i % 4) * 2.4}s`,
        delay: `${(i % 6) * 1.5}s`,
        drift: `${(i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 12)}px`,
        spin: `${220 + (i % 4) * 65}deg`,
        hue: i % 3 === 0 ? '#a81e3b' : i % 3 === 1 ? '#c93855' : '#8e132d',
      })),
    [petalCount]
  );

  return (
    <div
      style={{
        position: fixed ? 'fixed' : 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: fixed ? 1 : 2,
      }}
      aria-hidden="true"
    >
      {dustSpecs.map((d) => (
        <span
          key={d.id}
          style={{
            position: 'absolute',
            left: d.left,
            top: d.top,
            width: `${d.size}px`,
            height: `${d.size}px`,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #fff5cc 0%, #d4af37 60%, transparent 100%)',
            '--dust-x': d.dx,
            '--dust-y': d.dy,
            willChange: 'transform, opacity',
            animation: `floatDust ${d.duration} ease-in-out ${d.delay} infinite`,
          }}
        />
      ))}

      {showPetals &&
        petalSpecs.map((p) => (
          <svg
            key={p.id}
            width={p.size}
            height={p.size * 1.25}
            viewBox="0 0 20 26"
            style={{
              position: 'absolute',
              left: p.left,
              top: '-6vh',
              '--drift-x': p.drift,
              '--spin-deg': p.spin,
              willChange: 'transform, opacity',
              animation: `floatPetal ${p.duration} linear ${p.delay} infinite`,
            }}
          >
            <path
              d="M10 1C15 5 18.5 11.5 17 18.5C15.8 23.5 11.8 25 9.5 24.5C4.5 23.5 1.5 17 3 10.5C4.2 5.5 7 3 10 1Z"
              fill={p.hue}
              opacity="0.78"
            />
          </svg>
        ))}
    </div>
  );
}
