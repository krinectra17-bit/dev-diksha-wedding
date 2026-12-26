import React from 'react';
import { ArrowUp } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import {
  CornerOrnament,
  LotusCrest,
  RoyalDivider,
  RoyalDiya,
} from './RoyalOrnaments';
import AmbientParticles from './AmbientParticles';
import { soundEngine } from '../utils/soundEngine';

export default function FinalBlessingSection({ lang }) {
  const t = weddingData.translations[lang].closing;
  const coupleHearts = weddingData.couple.displayHeartsPair[lang];
  const dateDisplay = weddingData.weddingDate.display[lang];

  return (
    <footer className="royal-section closing-section">
      <AmbientParticles dustCount={18} petalCount={10} fixed={false} />

      <div className="royal-container">
        <div className="closing-royal-frame" data-reveal>
          <span className="closing-corner c-tl" aria-hidden="true">
            <CornerOrnament position="tl" />
          </span>
          <span className="closing-corner c-tr" aria-hidden="true">
            <CornerOrnament position="tr" />
          </span>
          <span className="closing-corner c-bl" aria-hidden="true">
            <CornerOrnament position="bl" />
          </span>
          <span className="closing-corner c-br" aria-hidden="true">
            <CornerOrnament position="br" />
          </span>

          <div className="closing-diya-pair">
            <RoyalDiya size={32} />
            <LotusCrest size={38} />
            <RoyalDiya size={32} />
          </div>

          <h2 className="closing-heading gold-shimmer-text">{t.heading}</h2>

          <RoyalDivider />

          <p className="closing-subtitle">{t.subtitle}</p>

          <div className="closing-couple-monogram">{coupleHearts}</div>

          <div className="closing-date-badge">{dateDisplay}</div>

          <a
            href="#welcome"
            className="royal-btn-outline closing-top-btn"
            onClick={() => soundEngine.playTapChime()}
          >
            <ArrowUp size={15} aria-hidden="true" />
            <span>{t.backToTop}</span>
          </a>
        </div>

        <p className="footer-credit">
          <span className="footer-credit-label">Designed &amp; Developed by </span>
          <a
            href="https://krinectra.online"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-credit-link"
          >
            Krinectra
          </a>
        </p>
      </div>
    </footer>
  );
}
