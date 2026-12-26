import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { CornerOrnament, RoyalDivider } from './RoyalOrnaments';
import { soundEngine } from '../utils/soundEngine';

export default function RSVPSection({ lang }) {
  const t = weddingData.translations[lang].rsvp;

  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState('yes');
  const [guestCount, setGuestCount] = useState('2');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const buildWhatsAppMessage = () => {
    const cleanName = guestName.trim();
    const attendanceText = attending === 'yes' ? t.yesOption : t.noOption;
    const cleanNote = message.trim();

    if (lang === 'hi') {
      const lines = [
        `✨ *शाही विवाह निमंत्रण — RSVP* ✨`,
        `*${weddingData.couple.displayPair.hi}*`,
        `तिथि: ${weddingData.weddingDate.display.hi}`,
        ``,
        `अतिथि का नाम: ${cleanName}`,
        `उपस्थिति: ${attendanceText}`,
      ];
      if (attending === 'yes') {
        lines.push(`अतिथियों की संख्या: ${guestCount}`);
      }
      if (cleanNote) {
        lines.push(`शुभकामना संदेश: ${cleanNote}`);
      }
      lines.push(``, `हार्दिक शुभकामनाओं सहित 🙏`);
      return lines.join('\n');
    }

    const lines = [
      `✨ *Royal Wedding RSVP — Dev & Diksha* ✨`,
      `Wedding Date: ${weddingData.weddingDate.display.en}`,
      ``,
      `Guest Name: ${cleanName}`,
      `Response: ${attendanceText}`,
    ];
    if (attending === 'yes') {
      lines.push(`Number of Guests: ${guestCount}`);
    }
    if (cleanNote) {
      lines.push(`Message & Blessings: ${cleanNote}`);
    }
    lines.push(``, `Sent with warm regards from the Royal Invitation.`);
    return lines.join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError(t.errorName);
      soundEngine.playTapChime();
      return;
    }

    setError('');
    soundEngine.playCelebration();

    const text = buildWhatsAppMessage();
    const waUrl = `https://wa.me/${weddingData.rsvpTarget.waNumber}?text=${encodeURIComponent(text)}`;

    // Navigate directly to WhatsApp without popup prompts or extra confirmation cards
    window.location.assign(waUrl);
  };

  return (
    <section id="rsvp" className="royal-section rsvp-section">
      <div className="royal-container">
        <div className="section-header" data-reveal>
          <RoyalDivider />
          <h2 className="section-heading">{t.heading}</h2>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="rsvp-royal-box" data-reveal>
          <span className="rsvp-corner r-tl" aria-hidden="true">
            <CornerOrnament position="tl" />
          </span>
          <span className="rsvp-corner r-tr" aria-hidden="true">
            <CornerOrnament position="tr" />
          </span>
          <span className="rsvp-corner r-bl" aria-hidden="true">
            <CornerOrnament position="bl" />
          </span>
          <span className="rsvp-corner r-br" aria-hidden="true">
            <CornerOrnament position="br" />
          </span>

          <form className="rsvp-form" onSubmit={handleSubmit} noValidate>
            <div className="rsvp-field">
              <label htmlFor="rsvp-guest-name" className="rsvp-label">
                {t.nameLabel} *
              </label>
              <input
                id="rsvp-guest-name"
                type="text"
                className="rsvp-input"
                placeholder={t.namePlaceholder}
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  if (error) setError('');
                }}
                required
              />
              {error && (
                <p className="rsvp-error" role="alert">
                  {error}
                </p>
              )}
            </div>

            <div className="rsvp-row-two">
              <div className="rsvp-field">
                <span className="rsvp-label">{t.attendanceLabel}</span>
                <div className="rsvp-radio-group">
                  <button
                    type="button"
                    className={`rsvp-choice-btn ${attending === 'yes' ? 'is-selected' : ''}`}
                    onClick={() => {
                      soundEngine.playTapChime();
                      setAttending('yes');
                    }}
                    aria-pressed={attending === 'yes'}
                  >
                    {t.yesOption}
                  </button>
                  <button
                    type="button"
                    className={`rsvp-choice-btn ${attending === 'no' ? 'is-selected' : ''}`}
                    onClick={() => {
                      soundEngine.playTapChime();
                      setAttending('no');
                    }}
                    aria-pressed={attending === 'no'}
                  >
                    {t.noOption}
                  </button>
                </div>
              </div>

              <div className="rsvp-field">
                <label htmlFor="rsvp-guests-count" className="rsvp-label">
                  {t.guestsLabel}
                </label>
                <select
                  id="rsvp-guests-count"
                  className="rsvp-input"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  disabled={attending === 'no'}
                >
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rsvp-field">
              <label htmlFor="rsvp-message" className="rsvp-label">
                {t.messageLabel}
              </label>
              <textarea
                id="rsvp-message"
                className="rsvp-input rsvp-textarea"
                rows={3}
                placeholder={t.messagePlaceholder}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="rsvp-submit-wrap">
              <button type="submit" className="royal-btn rsvp-submit-btn">
                <Send size={16} aria-hidden="true" />
                <span>{t.submitBtn}</span>
              </button>
              <p className="rsvp-privacy-note">{t.noDbNote}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
