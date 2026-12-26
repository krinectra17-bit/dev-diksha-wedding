import React, { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { soundEngine } from '../utils/soundEngine';

export default function LanguageSelector({ lang, setLang }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const t = weddingData.translations[lang].nav;

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);
      setScrolled(scrollTop > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLangChange = (nextLang) => {
    if (nextLang === lang) return;
    soundEngine.playTapChime();
    setLang(nextLang);
  };

  const navItems = [
    { href: '#welcome', label: t.welcome },
    { href: '#scratch-reveal', label: t.reveal },
    { href: '#events', label: t.events },
    { href: '#gallery', label: t.gallery },
    { href: '#venue', label: t.venue },
    { href: '#rsvp', label: t.rsvp },
  ];

  return (
    <header className={`royal-topbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
        aria-hidden="true"
      />

      <div className="royal-container topbar-inner">
        <a
          href="#welcome"
          className="topbar-monogram"
          onClick={() => soundEngine.playTapChime()}
        >
          {weddingData.couple.displayPair[lang]}
        </a>

        <nav className="topbar-nav" aria-label="Wedding sections">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="topbar-link"
              onClick={() => soundEngine.playTapChime()}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="lang-pill" role="group" aria-label="Language selector">
          <Globe size={14} className="lang-globe" aria-hidden="true" />
          <button
            type="button"
            className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
            onClick={() => handleLangChange('en')}
            aria-pressed={lang === 'en'}
          >
            EN
          </button>
          <button
            type="button"
            className={`lang-btn ${lang === 'hi' ? 'is-active' : ''}`}
            onClick={() => handleLangChange('hi')}
            aria-pressed={lang === 'hi'}
          >
            हिन्दी
          </button>
        </div>
      </div>
    </header>
  );
}
