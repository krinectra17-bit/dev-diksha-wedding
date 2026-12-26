import React from 'react';

export function LotusCrest({ className = '', size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 10C36 20 39 29 32 42C25 29 28 20 32 10Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="rgba(212,175,55,0.18)"
      />
      <path
        d="M32 42C22 36 16 27 17 17C25 22 29 30 32 42Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="rgba(212,175,55,0.12)"
      />
      <path
        d="M32 42C42 36 48 27 47 17C39 22 35 30 32 42Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="rgba(212,175,55,0.12)"
      />
      <path
        d="M32 44C19 42 10 35 8 27C16 29 24 35 32 44Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M32 44C45 42 54 35 56 27C48 29 40 35 32 44Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M20 48H44M26 53H38"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MandalaHalo({ size = 420, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      className={`mandala-halo-svg ${className}`}
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="112" stroke="rgba(212,175,55,0.22)" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="120" cy="120" r="96" stroke="rgba(243,229,171,0.16)" strokeWidth="1" />
      <circle cx="120" cy="120" r="76" stroke="rgba(212,175,55,0.2)" strokeWidth="1" strokeDasharray="2 5" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 30} 120 120)`}>
          <path
            d="M120 12C125 26 125 38 120 50C115 38 115 26 120 12Z"
            stroke="rgba(243,229,171,0.22)"
            strokeWidth="1"
            fill="rgba(212,175,55,0.04)"
          />
          <circle cx="120" cy="20" r="2" fill="rgba(243,229,171,0.35)" />
        </g>
      ))}
    </svg>
  );
}

export function RoyalToran() {
  return (
    <svg
      viewBox="0 0 600 44"
      className="royal-toran-svg"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 4 Q75 34 150 6 Q225 34 300 6 Q375 34 450 6 Q525 34 600 4"
        stroke="rgba(212,175,55,0.65)"
        strokeWidth="1.6"
        fill="rgba(168,30,59,0.14)"
      />
      <path
        d="M0 10 Q75 40 150 12 Q225 40 300 12 Q375 40 450 12 Q525 40 600 10"
        stroke="rgba(243,229,171,0.42)"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      {[75, 150, 225, 300, 375, 450, 525].map((x, idx) => (
        <g key={x}>
          <circle
            cx={x}
            cy={idx % 2 === 0 ? 22 : 10}
            r="4.2"
            fill={idx % 2 === 0 ? '#d4af37' : '#c93855'}
            stroke="#f3e5ab"
            strokeWidth="0.9"
          />
          <circle cx={x} cy={idx % 2 === 0 ? 31 : 18} r="2" fill="#f3e5ab" />
        </g>
      ))}
    </svg>
  );
}

export function HangingBell({ delay = '0s', height = 66 }) {
  return (
    <div
      className="hanging-bell-wrap"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transformOrigin: 'top center',
        animation: `gentleSwing 4.6s ease-in-out ${delay} infinite`,
      }}
      aria-hidden="true"
    >
      <div
        style={{
          width: '1.5px',
          height: `${height}px`,
          background: 'linear-gradient(180deg, rgba(212,175,55,0.2), #f3e5ab)',
        }}
      />
      <svg width="26" height="32" viewBox="0 0 28 34" fill="none">
        <circle cx="14" cy="4" r="2.5" stroke="#f3e5ab" strokeWidth="1.4" />
        <path
          d="M14 6.5C8.5 8 7 15 5 22H23C21 15 19.5 8 14 6.5Z"
          fill="url(#bellGold)"
          stroke="#f3e5ab"
          strokeWidth="1.2"
        />
        <ellipse cx="14" cy="22.5" rx="9" ry="2.2" fill="#8f6510" stroke="#f3e5ab" strokeWidth="1" />
        <circle cx="14" cy="26.5" r="2.3" fill="#f3e5ab" />
        <defs>
          <linearGradient id="bellGold" x1="5" y1="7" x2="23" y2="23" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff2c6" />
            <stop offset="0.5" stopColor="#d4af37" />
            <stop offset="1" stopColor="#8a600e" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function RoyalDiya({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <g style={{ transformOrigin: '24px 23px', animation: 'diyaFlicker 1.9s ease-in-out infinite' }}>
        <path
          d="M24 6C24 6 30 13.5 30 18.5C30 22 27.3 24.5 24 24.5C20.7 24.5 18 22 18 18.5C18 13.5 24 6 24 6Z"
          fill="url(#flameOuter)"
        />
        <path
          d="M24 12C24 12 27 16.2 27 19C27 20.8 25.7 22.2 24 22.2C22.3 22.2 21 20.8 21 19C21 16.2 24 12 24 12Z"
          fill="#fff9db"
        />
      </g>
      <path
        d="M8 26C12 34 36 34 40 26C35 28 13 28 8 26Z"
        fill="url(#diyaGold)"
        stroke="#f3e5ab"
        strokeWidth="1.3"
      />
      <path d="M17 33L15 38H33L31 33" stroke="#d4af37" strokeWidth="1.4" fill="#6b4b09" />
      <defs>
        <radialGradient id="flameOuter" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(24 18) rotate(90) scale(11 6)">
          <stop stopColor="#ffe885" />
          <stop offset="0.65" stopColor="#ff9b26" />
          <stop offset="1" stopColor="#d9480f" stopOpacity="0.3" />
        </radialGradient>
        <linearGradient id="diyaGold" x1="8" y1="26" x2="40" y2="33" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f3e5ab" />
          <stop offset="0.5" stopColor="#c89b2b" />
          <stop offset="1" stopColor="#7a530a" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function RoyalDivider() {
  return (
    <div className="royal-divider" aria-hidden="true">
      <span className="royal-divider-line" />
      <LotusCrest size={28} />
      <span className="royal-divider-line" />
    </div>
  );
}

export function CornerOrnament({ position = 'tl' }) {
  const rotateMap = {
    tl: 'rotate(0deg)',
    tr: 'rotate(90deg)',
    br: 'rotate(180deg)',
    bl: 'rotate(270deg)',
  };

  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      style={{
        transform: rotateMap[position] || 'rotate(0deg)',
        color: 'var(--gold-royal)',
        opacity: 0.85,
        pointerEvents: 'none',
      }}
    >
      <path d="M3 45V13C3 7.5 7.5 3 13 3H45" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 36V15C9 11.7 11.7 9 15 9H36" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M3 16C9 16 16 9 16 3" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="13" cy="13" r="2.2" fill="currentColor" />
    </svg>
  );
}
