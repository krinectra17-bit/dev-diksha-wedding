import React from 'react';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { CornerOrnament, RoyalDivider } from './RoyalOrnaments';
import { soundEngine } from '../utils/soundEngine';

export default function VenueSection({ lang }) {
  const t = weddingData.translations[lang].venue;
  const venueName = weddingData.venue.name[lang];
  const venueAddress = weddingData.venue.address[lang];
  const mapsUrl = weddingData.venue.mapsUrl;

  return (
    <section id="venue" className="royal-section venue-section">
      <div className="royal-container">
        <div className="section-header" data-reveal>
          <RoyalDivider />
          <h2 className="section-heading">{t.heading}</h2>
        </div>

        <div className="venue-layout-grid" data-reveal>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="venue-map-preview-card"
            onClick={() => soundEngine.playTapChime()}
            aria-label={`${venueName} — ${t.openMaps}`}
          >
            <span className="venue-corner v-tl" aria-hidden="true">
              <CornerOrnament position="tl" />
            </span>
            <span className="venue-corner v-tr" aria-hidden="true">
              <CornerOrnament position="tr" />
            </span>
            <span className="venue-corner v-bl" aria-hidden="true">
              <CornerOrnament position="bl" />
            </span>
            <span className="venue-corner v-br" aria-hidden="true">
              <CornerOrnament position="br" />
            </span>

            {/* Stylized Royal Rajasthan Heritage Location Illustration */}
            <div className="venue-map-canvas" aria-hidden="true">
              <svg viewBox="0 0 420 230" className="venue-map-svg" fill="none">
                <defs>
                  <pattern id="mapGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path d="M28 0H0V28" stroke="rgba(212,175,55,0.12)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="420" height="230" fill="url(#mapGrid)" />
                {/* Stylized road lines */}
                <path
                  d="M-10 175 C95 145, 165 130, 210 115 C265 96, 330 78, 430 55"
                  stroke="rgba(243,229,171,0.45)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d="M-10 175 C95 145, 165 130, 210 115 C265 96, 330 78, 430 55"
                  stroke="#d4af37"
                  strokeWidth="1.8"
                  strokeDasharray="6 6"
                />
                <path
                  d="M150 0 C175 72, 195 102, 224 230"
                  stroke="rgba(212,175,55,0.28)"
                  strokeWidth="3"
                />
                {/* Compass rose */}
                <circle cx="364" cy="48" r="22" stroke="rgba(212,175,55,0.4)" strokeWidth="1" />
                <path d="M364 30V66M346 48H382" stroke="rgba(243,229,171,0.45)" strokeWidth="1" />
                {/* Central palace pin ring */}
                <circle cx="210" cy="115" r="34" fill="rgba(212,175,55,0.12)" stroke="rgba(243,229,171,0.4)" />
                <circle cx="210" cy="115" r="18" fill="rgba(212,175,55,0.22)" />
              </svg>

              <div className="venue-pin-floating">
                <span className="venue-pin-pulse" />
                <span className="venue-pin-badge">
                  <MapPin size={22} />
                </span>
              </div>

              <div className="venue-heritage-chip">{t.heritageNote}</div>
            </div>

            <div className="venue-card-info">
              <span className="venue-sub-label">{t.subLabel}</span>
              <h3 className="venue-title">{venueName}</h3>
              <p className="venue-address">{venueAddress}</p>
              <span className="venue-card-hint">
                <Navigation size={14} aria-hidden="true" />
                <span>{t.cardHint}</span>
              </span>
            </div>
          </a>

          <div className="venue-action-row">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="royal-btn"
              onClick={() => soundEngine.playTapChime()}
            >
              <Navigation size={17} aria-hidden="true" />
              <span>{t.openMaps}</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
