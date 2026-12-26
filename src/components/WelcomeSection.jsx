import React from 'react';
import { weddingData } from '../data/weddingData';
import {
  CornerOrnament,
  HangingBell,
  LotusCrest,
  MandalaHalo,
  RoyalDivider,
  RoyalDiya,
  RoyalToran,
} from './RoyalOrnaments';

export default function WelcomeSection({ lang }) {
  const t = weddingData.translations[lang].welcome;
  const coupleNames = weddingData.couple.displayPair[lang];
  const photo = weddingData.welcomePhoto;

  return (
    <section id="welcome" className="royal-section welcome-section">
      {/* Traditional Rajasthani Toran garland & hanging golden bells */}
      <div className="welcome-toran-wrap" aria-hidden="true">
        <RoyalToran />
      </div>

      <div className="welcome-bells-bar" aria-hidden="true">
        <HangingBell delay="0.2s" height={22} />
        <HangingBell delay="1.1s" height={32} />
        <HangingBell delay="0.6s" height={32} />
        <HangingBell delay="1.5s" height={22} />
      </div>

      <div className="royal-container welcome-grid">
        <div className="welcome-text-col" data-reveal>
          <div className="welcome-crest-top">
            <RoyalDiya size={30} />
            <LotusCrest size={36} />
            <RoyalDiya size={30} />
          </div>

          <h1 className="welcome-heading gold-shimmer-text">{t.heading}</h1>

          <RoyalDivider />

          <p className="welcome-subtitle">{t.subtitle}</p>

          <div className="welcome-couple-banner">
            <span className="welcome-couple-names">{coupleNames}</span>
            <span className="welcome-date-pill">{t.datePill}</span>
          </div>
        </div>

        <div className="welcome-photo-col" data-reveal>
          <div className="welcome-mandala-backdrop" aria-hidden="true">
            <MandalaHalo size={410} />
          </div>

          <div className="jharokha-frame">
            <div className="jharokha-corner jharokha-tl">
              <CornerOrnament position="tl" />
            </div>
            <div className="jharokha-corner jharokha-tr">
              <CornerOrnament position="tr" />
            </div>
            <div className="jharokha-corner jharokha-bl">
              <CornerOrnament position="bl" />
            </div>
            <div className="jharokha-corner jharokha-br">
              <CornerOrnament position="br" />
            </div>

            <div className="jharokha-arch-window">
              <img
                src={photo.src}
                alt={photo.alt[lang]}
                width={photo.width}
                height={photo.height}
                className="welcome-portrait-img"
                loading="eager"
              />
              <div className="jharokha-inner-vignette" aria-hidden="true" />
            </div>

            <div className="jharokha-base-plate">
              <span>{coupleNames}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
