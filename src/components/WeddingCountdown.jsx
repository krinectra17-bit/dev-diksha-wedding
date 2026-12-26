import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { LotusCrest, RoyalDivider } from './RoyalOrnaments';

function computeTimeLeft(targetIsoIST) {
  const targetMs = new Date(targetIsoIST).getTime();
  const diff = targetMs - Date.now();

  if (diff <= 0) {
    return {
      isZero: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    isZero: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function WeddingCountdown({ lang }) {
  const t = weddingData.translations[lang].countdown;
  const [timeLeft, setTimeLeft] = useState(() =>
    computeTimeLeft(weddingData.weddingDate.isoIST)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(weddingData.weddingDate.isoIST));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { key: 'days', value: timeLeft.days, label: t.days },
    { key: 'hours', value: timeLeft.hours, label: t.hours },
    { key: 'minutes', value: timeLeft.minutes, label: t.minutes },
    { key: 'seconds', value: timeLeft.seconds, label: t.seconds },
  ];

  return (
    <section id="countdown" className="royal-section countdown-section">
      <div className="royal-container">
        <div className="section-header" data-reveal>
          <RoyalDivider />
          <h2 className="section-heading">{t.heading}</h2>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        {timeLeft.isZero ? (
          <div className="countdown-arrived-banner" data-reveal>
            <LotusCrest size={34} />
            <h3>{t.arrivedTitle}</h3>
            <p>{t.arrivedSubtitle}</p>
            <Sparkles size={20} aria-hidden="true" />
          </div>
        ) : (
          <div className="countdown-grid" data-reveal role="timer" aria-live="polite">
            {units.map((unit) => (
              <div key={unit.key} className="countdown-arch-card">
                <div className="countdown-value gold-shimmer-text">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="countdown-label">{unit.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
