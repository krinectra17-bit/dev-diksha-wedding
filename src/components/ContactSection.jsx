import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { LotusCrest, RoyalDivider } from './RoyalOrnaments';
import { soundEngine } from '../utils/soundEngine';

export default function ContactSection({ lang }) {
  const t = weddingData.translations[lang].contact;

  return (
    <section id="contact" className="royal-section contact-section">
      <div className="royal-container">
        <div className="section-header" data-reveal>
          <RoyalDivider />
          <h2 className="section-heading">{t.heading}</h2>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="contact-cards-grid" data-reveal>
          {weddingData.contacts.map((contact) => (
            <div key={contact.id} className="contact-royal-card">
              <div className="contact-card-crest">
                <LotusCrest size={24} />
                <span className="contact-desk-label">{contact.label[lang]}</span>
              </div>

              <a
                href={contact.telHref}
                className="contact-number-display"
                onClick={() => soundEngine.playTapChime()}
              >
                {contact.display}
              </a>

              <div className="contact-buttons-row">
                <a
                  href={contact.telHref}
                  className="royal-btn-outline contact-action-btn"
                  onClick={() => soundEngine.playTapChime()}
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>{t.callBtn}</span>
                </a>

                <a
                  href={`https://wa.me/${contact.waNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="royal-btn contact-action-btn"
                  onClick={() => soundEngine.playTapChime()}
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>{t.whatsappBtn}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
