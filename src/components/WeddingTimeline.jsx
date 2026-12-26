import React from 'react';
import { Clock } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { LotusCrest, RoyalDivider } from './RoyalOrnaments';

function EventIllustration({ type }) {
  switch (type) {
    case 'kalash':
      return (
        <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
          <path d="M22 24C18 32 19 46 32 48C45 46 46 32 42 24H22Z" stroke="#f3e5ab" strokeWidth="1.8" fill="rgba(212,175,55,0.16)" />
          <path d="M24 24L21 19H43L40 24" stroke="#f3e5ab" strokeWidth="1.6" />
          <circle cx="32" cy="15" r="5" stroke="#d4af37" strokeWidth="1.6" fill="rgba(243,229,171,0.22)" />
          <path d="M20 18C15 14 14 10 18 8M44 18C49 14 50 10 46 8M32 10V5" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M24 52H40" stroke="#f3e5ab" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'haldi':
      return (
        <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
          <path d="M14 34C14 45 22 50 32 50C42 50 50 45 50 34H14Z" stroke="#f3e5ab" strokeWidth="1.8" fill="rgba(232,168,56,0.26)" />
          <path d="M18 34C22 27 42 27 46 34" stroke="#f3e5ab" strokeWidth="1.5" fill="rgba(243,229,171,0.2)" />
          <circle cx="24" cy="19" r="4" stroke="#d4af37" strokeWidth="1.4" />
          <circle cx="40" cy="17" r="3.5" stroke="#d4af37" strokeWidth="1.4" />
          <circle cx="32" cy="12" r="2.5" fill="#f3e5ab" />
        </svg>
      );
    case 'sangeet':
      return (
        <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="36" rx="5" ry="12" stroke="#f3e5ab" strokeWidth="1.7" fill="rgba(212,175,55,0.18)" />
          <ellipse cx="48" cy="36" rx="5" ry="12" stroke="#f3e5ab" strokeWidth="1.7" fill="rgba(212,175,55,0.18)" />
          <path d="M16 24L48 24M16 48L48 48" stroke="#f3e5ab" strokeWidth="1.7" />
          <path d="M22 24L29 48L36 24L43 48" stroke="#d4af37" strokeWidth="1.4" />
          <path d="M30 16V8L38 6V14" stroke="#f3e5ab" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="27.5" cy="16.5" r="2.5" fill="#f3e5ab" />
          <circle cx="35.5" cy="14.5" r="2.5" fill="#f3e5ab" />
        </svg>
      );
    case 'sehra':
      return (
        <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
          <path d="M16 32C16 20 24 14 32 14C40 14 48 20 48 32H16Z" stroke="#f3e5ab" strokeWidth="1.8" fill="rgba(212,175,55,0.16)" />
          <path d="M18 26C25 22 39 22 46 26" stroke="#d4af37" strokeWidth="1.5" />
          <path d="M32 14V7M29 10L32 6L35 10" stroke="#f3e5ab" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M20 34V50M26 34V52M32 34V53M38 34V52M44 34V50" stroke="#f3e5ab" strokeWidth="1.3" strokeDasharray="2 3" />
        </svg>
      );
    case 'phere':
      return (
        <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
          <path d="M32 10C32 10 41 20 41 27C41 32 37 35 32 35C27 35 23 32 23 27C23 20 32 10 32 10Z" stroke="#f3e5ab" strokeWidth="1.7" fill="rgba(255,155,38,0.28)" />
          <path d="M32 18C32 18 36 23 36 27C36 29.5 34.2 31 32 31C29.8 31 28 29.5 28 27C28 23 32 18 32 18Z" fill="#fff2c6" />
          <path d="M16 39H48L44 47H20L16 39Z" stroke="#f3e5ab" strokeWidth="1.7" fill="rgba(212,175,55,0.16)" />
          <path d="M12 52H52" stroke="#d4af37" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
          <path d="M12 50V28C12 18 22 12 32 12C42 12 52 18 52 28V50H12Z" stroke="#f3e5ab" strokeWidth="1.7" fill="rgba(212,175,55,0.12)" />
          <path d="M22 50V34C22 28 26.5 24 32 24C37.5 24 42 28 42 34V50" stroke="#d4af37" strokeWidth="1.5" />
          <circle cx="32" cy="18" r="2.2" fill="#f3e5ab" />
          <path d="M8 50H56" stroke="#f3e5ab" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function WeddingTimeline({ lang }) {
  const t = weddingData.translations[lang].timeline;

  return (
    <section id="events" className="royal-section timeline-section">
      <div className="royal-container">
        <div className="section-header" data-reveal>
          <RoyalDivider />
          <h2 className="section-heading">{t.heading}</h2>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="timeline-days-stack">
          {weddingData.eventDays.map((dayGroup) => (
            <div key={dayGroup.id} className="timeline-day-block">
              <div className="timeline-day-header" data-reveal>
                <LotusCrest size={26} />
                <h3 className="timeline-day-title">{dayGroup.dayTitle[lang]}</h3>
                <p className="timeline-day-sub">{dayGroup.subtitle[lang]}</p>
              </div>

              <div className="timeline-spine-wrap">
                <div className="timeline-spine-line" aria-hidden="true" />

                {dayGroup.events.map((ev, idx) => (
                  <article
                    key={ev.id}
                    className={`timeline-item ${
                      idx % 2 === 0 ? 'timeline-item-left' : 'timeline-item-right'
                    }`}
                    data-reveal
                  >
                    <div className="timeline-marker" aria-hidden="true">
                      <span className="timeline-marker-core" />
                    </div>

                    <div className="timeline-card">
                      <div className="timeline-card-icon">
                        <EventIllustration type={ev.icon} />
                      </div>

                      <div className="timeline-card-body">
                        <div className="timeline-time-badge">
                          <Clock size={14} aria-hidden="true" />
                          <span>{ev.time[lang]}</span>
                        </div>
                        <h4 className="timeline-event-name">{ev.name[lang]}</h4>
                        <p className="timeline-event-desc">{ev.description[lang]}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
