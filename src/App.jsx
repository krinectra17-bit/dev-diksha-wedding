import React, { useEffect, useState } from 'react';
import PalaceOpening from './components/PalaceOpening';
import MusicPlayer from './components/MusicPlayer';
import LanguageSelector from './components/LanguageSelector';
import AmbientParticles from './components/AmbientParticles';
import WelcomeSection from './components/WelcomeSection';
import ScratchRevealCard from './components/ScratchRevealCard';
import WeddingTimeline from './components/WeddingTimeline';
import CoupleGallery from './components/CoupleGallery';
import WeddingCountdown from './components/WeddingCountdown';
import VenueSection from './components/VenueSection';
import ContactSection from './components/ContactSection';
import RSVPSection from './components/RSVPSection';
import FinalBlessingSection from './components/FinalBlessingSection';
import './App.css';

export default function App() {
  const [lang, setLang] = useState('en');
  const [hasEntered, setHasEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(() => {
    try {
      const saved = sessionStorage.getItem('dev_diksha_audio_pref_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        return Boolean(parsed.isMuted);
      }
    } catch {
      // ignore storage errors
    }
    return false;
  });
  const [audioTriggerToken, setAudioTriggerToken] = useState(0);

  // Sync <html lang> attribute for typography & screen readers
  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  }, [lang]);

  // Smooth intersection observer for scroll animations without hiding initial view
  useEffect(() => {
    if (!hasEntered || typeof IntersectionObserver === 'undefined') return undefined;

    const nodes = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        node.classList.add('is-revealed-in');
      } else {
        node.classList.add('reveal-ready');
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, [hasEntered]);

  const handleEnterInvitation = () => {
    setAudioTriggerToken((n) => n + 1);
    setTimeout(() => {
      setHasEntered(true);
    }, 1050);
  };

  return (
    <div className="royal-app-shell">
      <AmbientParticles dustCount={14} petalCount={6} fixed />

      <PalaceOpening
        lang={lang}
        isOpen={hasEntered}
        onEnter={handleEnterInvitation}
      />

      <LanguageSelector lang={lang} setLang={setLang} />

      <main className={`royal-main-content ${hasEntered ? 'is-revealed' : ''}`}>
        <WelcomeSection lang={lang} />
        <ScratchRevealCard lang={lang} />
        <WeddingTimeline lang={lang} />
        <CoupleGallery lang={lang} />
        <WeddingCountdown lang={lang} />
        <VenueSection lang={lang} />
        <ContactSection lang={lang} />
        <RSVPSection lang={lang} />
      </main>

      <FinalBlessingSection lang={lang} />

      <MusicPlayer
        lang={lang}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
        audioTriggerToken={audioTriggerToken}
      />
    </div>
  );
}
