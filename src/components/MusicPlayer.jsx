import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX, SlidersHorizontal } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { soundEngine } from '../utils/soundEngine';

const STORAGE_KEY = 'dev_diksha_audio_pref_v1';

export default function MusicPlayer({
  lang,
  isPlaying,
  setIsPlaying,
  isMuted,
  setIsMuted,
  audioTriggerToken,
}) {
  const t = weddingData.translations[lang].music;
  const audioRef = useRef(null);
  const fadeRafRef = useRef(null);

  const [volume, setVolume] = useState(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.volume === 'number') return parsed.volume;
      }
    } catch {
      // ignore storage errors
    }
    return weddingData.audio.defaultVolume;
  });

  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    soundEngine.setMuted(isMuted);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ volume, isMuted }));
    } catch {
      // ignore storage errors
    }
  }, [isMuted, volume]);

  const fadeVolume = (targetVol, durationMs = 1100, onComplete) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);

    const startVol = audio.volume;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * eased));

      if (progress < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else if (onComplete) {
        onComplete();
      }
    };

    fadeRafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    if (!audioTriggerToken) return;
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0;
    audio.muted = isMuted;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
          if (!isMuted) {
            fadeVolume(volume, 1600);
          }
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioTriggerToken]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = isMuted;
    if (isPlaying && !isMuted) {
      fadeVolume(volume, 300);
    }
  }, [volume, isMuted, isPlaying]);

  useEffect(() => {
    return () => {
      if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);
    };
  }, []);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      soundEngine.playTapChime();
      fadeVolume(0, 500, () => {
        audio.pause();
        setIsPlaying(false);
      });
    } else {
      if (isMuted) {
        setIsMuted(false);
        soundEngine.setMuted(false);
      }
      audio.volume = 0;
      audio.muted = false;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          fadeVolume(volume, 1200);
          soundEngine.playTapChime();
        })
        .catch(() => {});
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.playTapChime();
    }
  };

  const activeMusic = isPlaying && !isMuted;

  return (
    <div className="music-floating-dock" aria-label={t.nowPlaying}>
      <audio
        ref={audioRef}
        src={weddingData.audio.musicSrc}
        loop
        preload="metadata"
      />

      {showControls && (
        <div className="music-popover" role="region" aria-label={t.nowPlaying}>
          <div className="music-popover-title">
            <Music size={14} aria-hidden="true" />
            <span>{weddingData.audio.trackTitle[lang]}</span>
          </div>

          <div className="music-popover-controls">
            <button
              type="button"
              className="music-mini-btn"
              onClick={togglePlayPause}
              aria-label={isPlaying ? t.pause : t.play}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              <span>{isPlaying ? t.pause : t.play}</span>
            </button>

            <button
              type="button"
              className="music-mini-btn"
              onClick={toggleMute}
              aria-label={isMuted ? t.unmute : t.mute}
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              <span>{isMuted ? t.unmute : t.mute}</span>
            </button>
          </div>

          <label className="music-volume-row">
            <span className="music-volume-label">{t.volume}</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                const nextVol = parseFloat(e.target.value);
                setVolume(nextVol);
                if (nextVol > 0 && isMuted) setIsMuted(false);
              }}
              aria-label={t.volume}
            />
          </label>
        </div>
      )}

      <div className="music-dock-buttons">
        <button
          type="button"
          className="music-settings-btn"
          onClick={() => {
            soundEngine.playTapChime();
            setShowControls((prev) => !prev);
          }}
          aria-label={t.volume}
          aria-expanded={showControls}
          title={t.volume}
        >
          <SlidersHorizontal size={15} />
        </button>

        {activeMusic && (
          <span className="music-eq-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        )}

        <button
          type="button"
          className={`music-circle-btn ${activeMusic ? 'is-active' : ''}`}
          onClick={togglePlayPause}
          aria-label={isPlaying ? t.pause : t.enable}
          title={isPlaying ? t.pause : t.enable}
        >
          <span className="music-ring" aria-hidden="true" />
          {activeMusic ? (
            <Pause size={18} />
          ) : (
            <Play size={18} style={{ marginLeft: '2px' }} />
          )}
        </button>

        <button
          type="button"
          className={`music-mute-btn ${isMuted ? 'is-muted' : ''}`}
          onClick={toggleMute}
          aria-label={isMuted ? t.unmute : t.mute}
          title={isMuted ? t.unmute : t.mute}
        >
          {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      </div>
    </div>
  );
}
