import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { HangingBell, LotusCrest, RoyalDiya } from './RoyalOrnaments';
import { soundEngine } from '../utils/soundEngine';

export default function PalaceOpening({ lang, onEnter, isOpen }) {
  const [openingAnim, setOpeningAnim] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const shouldHide = dismissed || isOpen;

  const t = weddingData.translations[lang].opening;
  const groom = weddingData.couple.groom[lang];
  const bride = weddingData.couple.bride[lang];
  const dateDisplay = weddingData.weddingDate.display[lang];

  // Lock background scroll while palace gates cover viewport
  useEffect(() => {
    if (!shouldHide) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [shouldHide]);

  if (shouldHide) return null;

  const handleEnterClick = () => {
    if (openingAnim) return;
    setOpeningAnim(true);
    soundEngine.playDoorOpen();
    onEnter();

    setTimeout(() => {
      setDismissed(true);
    }, 1250);
  };

  return (
    <div
      className={`palace-opening ${openingAnim ? 'is-opening' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${groom} & ${bride} ${t.tagline}`}
    >
      {/* Warm golden inner palace radiance revealed as doors part */}
      <div className="palace-inner-light" aria-hidden="true" />

      {/* Outer carved Rajasthani palace arch pillars */}
      <div className="palace-pillar palace-pillar-left" aria-hidden="true" />
      <div className="palace-pillar palace-pillar-right" aria-hidden="true" />

      {/* Top carved arch & hanging golden bells */}
      <div className="palace-top-arch" aria-hidden="true">
        <div className="palace-bells-row">
          <HangingBell delay="0s" height={54} />
          <HangingBell delay="0.9s" height={72} />
          <div className="palace-arch-crest">
            <LotusCrest size={40} />
          </div>
          <HangingBell delay="1.4s" height={72} />
          <HangingBell delay="0.4s" height={54} />
        </div>
      </div>

      {/* Left & Right 3D Palace Doors */}
      <div className="palace-doors-stage" aria-hidden="true">
        <div className="palace-door palace-door-left">
          <div className="door-panel-frame">
            <div className="door-arch-carving" />
            <div className="door-medallion">
              <LotusCrest size={46} />
            </div>
            <div className="door-studs">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>

        <div className="palace-door palace-door-right">
          <div className="door-panel-frame">
            <div className="door-arch-carving" />
            <div className="door-medallion">
              <LotusCrest size={46} />
            </div>
            <div className="door-studs">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>

      {/* Center Royal Crest & Invitation Title */}
      <div className="palace-center-overlay">
        <div className="palace-crest-card">
          <div className="palace-diyas-row">
            <RoyalDiya size={30} />
            <span className="palace-eyebrow-script">{t.skipHint}</span>
            <RoyalDiya size={30} />
          </div>

          <div className="palace-monogram" aria-label={`${groom} & ${bride}`}>
            <span className="palace-name">{groom}</span>
            <span className="palace-amp">&amp;</span>
            <span className="palace-name">{bride}</span>
          </div>

          <p className="palace-tagline">{t.tagline}</p>

          <div className="palace-date-badge">{dateDisplay}</div>

          <button
            type="button"
            className="royal-btn palace-enter-btn"
            onClick={handleEnterClick}
          >
            <Sparkles size={17} aria-hidden="true" />
            <span>{t.enterBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
