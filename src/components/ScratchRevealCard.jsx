import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { CornerOrnament, LotusCrest, RoyalDivider } from './RoyalOrnaments';
import { soundEngine } from '../utils/soundEngine';

const REVEAL_THRESHOLD = 60;
const MASK_W = 80;
const MASK_H = 44;

export default function ScratchRevealCard({ lang }) {
  const t = weddingData.translations[lang].scratch;
  const dateDisplay = weddingData.weddingDate.display[lang];
  const dayDisplay = weddingData.weddingDate.day[lang];
  const coupleDisplay = weddingData.couple.displayPair[lang];

  const cardWrapRef = useRef(null);
  const scratchCanvasRef = useRef(null);
  const maskCanvasRef = useRef(null);
  const confettiCanvasRef = useRef(null);

  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const strokeCountRef = useRef(0);
  const confettiRafRef = useRef(null);
  const sizeRef = useRef({ width: 320, height: 220 });

  const [scratchPercent, setScratchPercent] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  const floatingHearts = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${8 + ((i * 19) % 84)}%`,
        delay: `${(i % 5) * 0.24}s`,
        duration: `${2.6 + (i % 4) * 0.55}s`,
        drift: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 7)}px`,
        size: 14 + (i % 3) * 4,
      })),
    []
  );

  const burstPetals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${(i * 29 + 7) % 92}%`,
        delay: `${(i % 5) * 0.2}s`,
        duration: `${3.2 + (i % 4) * 0.65}s`,
        drift: `${(i % 2 === 0 ? 1 : -1) * (20 + (i % 4) * 12)}px`,
        spin: `${180 + (i % 4) * 60}deg`,
        size: 11 + (i % 3) * 3,
      })),
    []
  );

  // Paint brushed antique gold foil + initialize tiny offscreen mask for zero-lag pixel counting
  const initScratchSurface = useCallback(() => {
    const canvas = scratchCanvasRef.current;
    const wrapper = cardWrapRef.current;
    if (!canvas || !wrapper) return;

    const rect = wrapper.getBoundingClientRect();
    const width = Math.max(250, Math.round(rect.width));
    const height = Math.max(210, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    sizeRef.current = { width, height };

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, width, height);

    // Rich antique brushed gold foil gradient
    const goldGrad = ctx.createLinearGradient(0, 0, width, height);
    goldGrad.addColorStop(0, '#a87815');
    goldGrad.addColorStop(0.26, '#e9ca6d');
    goldGrad.addColorStop(0.5, '#f8e9ad');
    goldGrad.addColorStop(0.74, '#cfa034');
    goldGrad.addColorStop(1, '#9c6d10');
    ctx.fillStyle = goldGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle metallic sheen bands
    ctx.strokeStyle = 'rgba(255, 248, 220, 0.14)';
    ctx.lineWidth = 1;
    for (let y = 5; y < height; y += 7) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Fine glitter speckles
    for (let i = 0; i < 85; i++) {
      const sx = (i * 73 + 19) % width;
      const sy = (i * 97 + 31) % height;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(92,52,6,0.15)';
      ctx.fillRect(sx, sy, 2, 2);
    }

    // Ornamental inner mandala & engraved border
    ctx.strokeStyle = 'rgba(72, 20, 12, 0.32)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10, 10, width - 20, height - 20);
    ctx.strokeStyle = 'rgba(255, 248, 220, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(15, 15, width - 30, height - 30);

    const cx = width / 2;
    const cy = height / 2;
    ctx.strokeStyle = 'rgba(72, 20, 12, 0.2)';
    [32, 50, 68].forEach((r) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Clear hint text centered on gold foil
    ctx.fillStyle = 'rgba(54, 10, 16, 0.86)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const fontSize = width < 360 ? 12 : 14;
    ctx.font = `600 ${fontSize}px "Cinzel", Georgia, serif`;
    ctx.fillText(t.canvasHint, cx, cy);

    // Initialize tiny 80x44 offscreen mask canvas (100% opaque initially)
    if (!maskCanvasRef.current) {
      maskCanvasRef.current = document.createElement('canvas');
      maskCanvasRef.current.width = MASK_W;
      maskCanvasRef.current.height = MASK_H;
    }
    const mCtx = maskCanvasRef.current.getContext('2d', { willReadFrequently: true });
    mCtx.globalCompositeOperation = 'source-over';
    mCtx.fillStyle = '#000';
    mCtx.fillRect(0, 0, MASK_W, MASK_H);
  }, [t.canvasHint]);

  useEffect(() => {
    if (!isRevealed) {
      initScratchSurface();
    }
  }, [initScratchSurface, isRevealed, resetTick]);

  useEffect(() => {
    const handleResize = () => {
      if (!isRevealed && scratchPercent < 4) {
        initScratchSurface();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [initScratchSurface, isRevealed, scratchPercent]);

  const launchConfetti = useCallback(() => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = Math.max(280, rect.width);
    canvas.height = Math.max(280, rect.height);
    const ctx = canvas.getContext('2d');

    const colors = ['#f3e5ab', '#d4af37', '#fff4cc', '#c93855', '#e8a838', '#fdf8ec'];
    const particles = Array.from({ length: 80 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 80 + (Math.random() - 0.5) * 0.4;
      const speed = 3 + Math.random() * 6;
      return {
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: 5 + Math.random() * 5,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.22,
        alpha: 1,
      };
    });

    if (confettiRafRef.current) cancelAnimationFrame(confettiRafRef.current);

    const renderFrame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.vx *= 0.99;
        p.rot += p.rotSpeed;
        p.alpha -= 0.011;

        if (p.alpha > 0.02) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
          ctx.restore();
        }
      });

      if (alive > 0) {
        confettiRafRef.current = requestAnimationFrame(renderFrame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    confettiRafRef.current = requestAnimationFrame(renderFrame);
  }, []);

  useEffect(() => {
    return () => {
      if (confettiRafRef.current) cancelAnimationFrame(confettiRafRef.current);
    };
  }, []);

  const triggerReveal = useCallback(() => {
    setIsRevealed(true);
    setShowCelebration(true);
    setScratchPercent(100);
    soundEngine.playCelebration();
    launchConfetti();
  }, [launchConfetti]);

  // Measure scratched percentage on the active center reveal zone via tiny 80x44 mask (<0.05ms!)
  const computeScratchedPercentage = useCallback(() => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return 0;
    const mCtx = maskCanvas.getContext('2d', { willReadFrequently: true });
    const data = mCtx.getImageData(0, 0, MASK_W, MASK_H).data;

    // Sample the primary scratchable center area (skipping outer 12% ornamental margin)
    const xStart = Math.floor(MASK_W * 0.1);
    const xEnd = Math.ceil(MASK_W * 0.9);
    const yStart = Math.floor(MASK_H * 0.1);
    const yEnd = Math.ceil(MASK_H * 0.9);

    let cleared = 0;
    let total = 0;
    for (let y = yStart; y < yEnd; y++) {
      for (let x = xStart; x < xEnd; x++) {
        const idx = (y * MASK_W + x) * 4 + 3;
        total++;
        if (data[idx] < 100) cleared++;
      }
    }

    return total > 0 ? Math.min(100, Math.round((cleared / total) * 100)) : 0;
  }, []);

  const scratchAt = useCallback(
    (clientX, clientY) => {
      const canvas = scratchCanvasRef.current;
      const maskCanvas = maskCanvasRef.current;
      if (!canvas || !maskCanvas || isRevealed) return;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const { width, height } = sizeRef.current;

      // Generous, buttery-smooth brush sized proportionally to the card
      const brushSize = Math.max(48, Math.round(rect.width * 0.14));
      const dpr = canvas.width / rect.width;

      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = brushSize;

      if (lastPointRef.current) {
        ctx.beginPath();
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, brushSize / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Mirror stroke onto tiny low-res mask for instantaneous 60fps progress checking
      const scaleX = MASK_W / width;
      const scaleY = MASK_H / height;
      const mx = x * scaleX;
      const my = y * scaleY;
      const mCtx = maskCanvas.getContext('2d', { willReadFrequently: true });
      mCtx.save();
      mCtx.globalCompositeOperation = 'destination-out';
      mCtx.lineCap = 'round';
      mCtx.lineJoin = 'round';
      mCtx.lineWidth = Math.max(7, brushSize * scaleX);

      if (lastPointRef.current) {
        mCtx.beginPath();
        mCtx.moveTo(lastPointRef.current.x * scaleX, lastPointRef.current.y * scaleY);
        mCtx.lineTo(mx, my);
        mCtx.stroke();
      } else {
        mCtx.beginPath();
        mCtx.arc(mx, my, Math.max(3.5, (brushSize * scaleX) / 2), 0, Math.PI * 2);
        mCtx.fill();
      }
      mCtx.restore();

      lastPointRef.current = { x, y };
      soundEngine.playScratchTick();

      strokeCountRef.current += 1;
      if (strokeCountRef.current % 3 === 0) {
        const pct = computeScratchedPercentage();
        setScratchPercent(pct);
        if (pct >= REVEAL_THRESHOLD) {
          triggerReveal();
        }
      }
    },
    [computeScratchedPercentage, isRevealed, triggerReveal]
  );

  // Unified Pointer + Touch handling with native passive:false scroll lock on mobile
  useEffect(() => {
    const canvas = scratchCanvasRef.current;
    if (!canvas) return undefined;

    const handleTouchStart = (e) => {
      if (isRevealed) return;
      e.preventDefault();
      isDrawingRef.current = true;
      lastPointRef.current = null;
      const touch = e.touches[0];
      if (touch) scratchAt(touch.clientX, touch.clientY);
    };

    const handleTouchMove = (e) => {
      if (!isDrawingRef.current || isRevealed) return;
      e.preventDefault();
      const touch = e.touches[0];
      if (touch) scratchAt(touch.clientX, touch.clientY);
    };

    const handleTouchEnd = () => {
      if (!isDrawingRef.current) return;
      isDrawingRef.current = false;
      lastPointRef.current = null;
      if (!isRevealed) {
        const pct = computeScratchedPercentage();
        setScratchPercent(pct);
        if (pct >= REVEAL_THRESHOLD) {
          triggerReveal();
        }
      }
    };

    canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd);
    canvas.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
      canvas.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [computeScratchedPercentage, isRevealed, scratchAt, triggerReveal]);

  const handleMouseDown = (e) => {
    if (isRevealed) return;
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseMove = (e) => {
    if (!isDrawingRef.current || isRevealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (!isRevealed) {
      const pct = computeScratchedPercentage();
      setScratchPercent(pct);
      if (pct >= REVEAL_THRESHOLD) {
        triggerReveal();
      }
    }
  };

  const handleReplay = () => {
    soundEngine.playTapChime();
    setIsRevealed(false);
    setShowCelebration(false);
    setScratchPercent(0);
    strokeCountRef.current = 0;
    lastPointRef.current = null;
    setResetTick((n) => n + 1);
  };

  return (
    <section id="scratch-reveal" className="royal-section scratch-section">
      <div className="royal-container">
        <div className="section-header" data-reveal>
          <RoyalDivider />
          <h2 className="section-heading">{t.heading}</h2>
          <p className="section-subtitle scratch-instruction">{t.instruction}</p>
        </div>

        <div className={`scratch-stage ${isRevealed ? 'is-revealed' : ''}`} data-reveal>
          <canvas
            ref={confettiCanvasRef}
            className="scratch-confetti-canvas"
            aria-hidden="true"
          />

          {showCelebration && (
            <div className="scratch-celebration-fx" aria-hidden="true">
              {burstPetals.map((p) => (
                <svg
                  key={`burst-petal-${p.id}`}
                  width={p.size}
                  height={p.size * 1.25}
                  viewBox="0 0 20 26"
                  style={{
                    position: 'absolute',
                    left: p.left,
                    top: '-30px',
                    '--drift-x': p.drift,
                    '--spin-deg': p.spin,
                    animation: `floatPetal ${p.duration} linear ${p.delay} forwards`,
                  }}
                >
                  <path
                    d="M10 1C15 5 18.5 11.5 17 18.5C15.8 23.5 11.8 25 9.5 24.5C4.5 23.5 1.5 17 3 10.5C4.2 5.5 7 3 10 1Z"
                    fill={p.id % 2 === 0 ? '#b32645' : '#d63e5e'}
                  />
                </svg>
              ))}

              {floatingHearts.map((h) => (
                <Heart
                  key={`heart-${h.id}`}
                  size={h.size}
                  fill="#d4af37"
                  color="#f3e5ab"
                  style={{
                    position: 'absolute',
                    left: h.left,
                    bottom: '20px',
                    '--heart-drift': h.drift,
                    animation: `floatHeartUp ${h.duration} ease-out ${h.delay} forwards`,
                  }}
                />
              ))}
            </div>
          )}

          <div className="scratch-card-outer">
            <div className="scratch-corner scratch-tl">
              <CornerOrnament position="tl" />
            </div>
            <div className="scratch-corner scratch-tr">
              <CornerOrnament position="tr" />
            </div>
            <div className="scratch-corner scratch-bl">
              <CornerOrnament position="bl" />
            </div>
            <div className="scratch-corner scratch-br">
              <CornerOrnament position="br" />
            </div>

            <div className="scratch-card-surface" ref={cardWrapRef}>
              <div className="scratch-hidden-content">
                <LotusCrest size={28} />
                <p className="scratch-invited-label">{t.invited}</p>
                <div className="scratch-date-main gold-shimmer-text">{dateDisplay}</div>
                <div className="scratch-day-pill">{dayDisplay}</div>
                <p className="scratch-couple-footer">{coupleDisplay}</p>
              </div>

              {!isRevealed && <div className="scratch-foil-shimmer" aria-hidden="true" />}

              <canvas
                ref={scratchCanvasRef}
                className={`scratch-foil-canvas ${isRevealed ? 'is-cleared' : ''}`}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                aria-label={t.instruction}
              />
            </div>
          </div>

          <div className="scratch-meta-row">
            {!isRevealed ? (
              <div className="scratch-progress-wrap">
                <div className="scratch-progress-pill">
                  <Sparkles size={14} aria-hidden="true" />
                  <span>
                    {t.progressLabel}: {scratchPercent}%
                  </span>
                </div>
                <div className="scratch-progress-track" aria-hidden="true">
                  <div
                    className="scratch-progress-fill"
                    style={{ width: `${Math.min(100, Math.round((scratchPercent / REVEAL_THRESHOLD) * 100))}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="scratch-revealed-actions">
                <p className="scratch-celebration-msg">{t.celebrationBanner}</p>
                <button
                  type="button"
                  className="royal-btn-outline scratch-replay-btn"
                  onClick={handleReplay}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>{t.replay}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
