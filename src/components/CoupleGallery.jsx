import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { CornerOrnament, RoyalDivider } from './RoyalOrnaments';
import { soundEngine } from '../utils/soundEngine';

export default function CoupleGallery({ lang }) {
  const t = weddingData.translations[lang].gallery;
  const photos = weddingData.galleryPhotos;

  const [activeIndex, setActiveIndex] = useState(null);
  const touchStartXRef = useRef(null);

  const openLightbox = (index) => {
    soundEngine.playTapChime();
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    soundEngine.playTapChime();
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    soundEngine.playTapChime();
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
  }, [photos.length]);

  const showNext = useCallback(() => {
    soundEngine.playTapChime();
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 48) {
      if (delta > 0) showPrev();
      else showNext();
    }
  };

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section id="gallery" className="royal-section gallery-section">
      <div className="royal-container">
        <div className="section-header" data-reveal>
          <RoyalDivider />
          <h2 className="section-heading">{t.heading}</h2>
          <p className="section-subtitle">{t.subtitle}</p>
          <p className="gallery-hint">{t.tapToView}</p>
        </div>

        <div className="gallery-stagger-grid">
          {photos.map((photo, index) => {
            const isLandscape = photo.width > photo.height;
            return (
              <figure
                key={photo.id}
                className={`gallery-frame-card ${
                  isLandscape ? 'is-landscape' : 'is-portrait'
                } ${index % 2 === 1 ? 'is-staggered' : ''}`}
                data-reveal
              >
                <button
                  type="button"
                  className="gallery-frame-btn"
                  onClick={() => openLightbox(index)}
                  aria-label={`${photo.caption[lang]} — ${t.tapToView}`}
                >
                  <span className="gallery-corner g-tl" aria-hidden="true">
                    <CornerOrnament position="tl" />
                  </span>
                  <span className="gallery-corner g-tr" aria-hidden="true">
                    <CornerOrnament position="tr" />
                  </span>
                  <span className="gallery-corner g-bl" aria-hidden="true">
                    <CornerOrnament position="bl" />
                  </span>
                  <span className="gallery-corner g-br" aria-hidden="true">
                    <CornerOrnament position="br" />
                  </span>

                  <div
                    className="gallery-img-wrap"
                    style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt[lang]}
                      width={photo.width}
                      height={photo.height}
                      style={{ objectPosition: photo.objectPosition }}
                      loading="lazy"
                    />
                    <span className="gallery-zoom-badge" aria-hidden="true">
                      <Expand size={15} />
                    </span>
                  </div>

                  <figcaption className="gallery-caption">{photo.caption[lang]}</figcaption>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {activePhoto &&
        createPortal(
          <div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption[lang]}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="lightbox-shell" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="lightbox-close-btn"
                onClick={closeLightbox}
                aria-label={t.close}
              >
                <X size={22} />
              </button>

              <button
                type="button"
                className="lightbox-nav-btn lightbox-prev"
                onClick={showPrev}
                aria-label={t.prev}
              >
                <ChevronLeft size={26} />
              </button>

              <div className="lightbox-media-box">
                <img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt[lang]}
                  className="lightbox-img"
                />
                <div className="lightbox-footer">
                  <p className="lightbox-caption">{activePhoto.caption[lang]}</p>
                  <span className="lightbox-counter">
                    {activeIndex + 1} / {photos.length}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="lightbox-nav-btn lightbox-next"
                onClick={showNext}
                aria-label={t.next}
              >
                <ChevronRight size={26} />
              </button>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
