import { useCallback, useEffect, useMemo, useState } from 'react';
import { invitation } from './config/invitation';
import { buildGoogleCalendarUrl, downloadIcsFile } from './utils/calendar';
import Countdown from './components/Countdown';
import Lightbox from './components/Lightbox';
import ConfettiBurst from './components/ConfettiBurst';
import MusicToggle from './components/MusicToggle';
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CalendarIcon,
  ClockIcon,
  CopyIcon,
  DownloadIcon,
  ExpandIcon,
  HeartIcon,
  MapPinIcon,
  ShareIcon,
  SparkleIcon,
} from './components/Icons';

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [toast, setToast] = useState('');
  const [wishCount, setWishCount] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const heroPhoto = invitation.photos[0];
  const galleryPhotos = invitation.photos.slice(1);

  const googleCalendarUrl = useMemo(
    () => buildGoogleCalendarUrl(invitation),
    []
  );

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  // Subtle scroll-reveal for editorial sections
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast(label);
    }
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: invitation.share.title,
          text: invitation.share.text,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    await handleCopy(shareUrl, 'Invitation link copied');
  };

  const handleSendWish = () => {
    setBurstKey((prev) => prev + 1);
    setWishCount((prev) => prev + 1);
    showToast(`Sending warm wishes to ${invitation.name}`);
  };

  const handleDownloadCalendar = () => {
    downloadIcsFile(invitation);
    showToast('Calendar invite downloaded');
  };

  return (
    <div className="page-shell">
      {/* Ambient peach & lavender soft gradient orbs */}
      <div className="ambient-layer" aria-hidden="true">
        <span className="orb orb-peach" />
        <span className="orb orb-lavender" />
        <span className="orb orb-blush" />
      </div>

      <ConfettiBurst trigger={burstKey} />

      <main className="page-content">
        {/* HERO */}
        <header className="hero">
          <div className="hero-top-row">
            <span className="eyebrow">
              <SparkleIcon size={12} />
              <span>{invitation.eyebrow}</span>
              <SparkleIcon size={12} />
            </span>
          </div>

          <div className="hero-grid">
            <div className="hero-copy">
              <div className="age-badge" aria-label={invitation.ageLabel}>
                <span className="age-badge-num">{invitation.ageNumber}</span>
                <span className="age-badge-text">Year</span>
              </div>

              <h1 className="hero-name">{invitation.name}</h1>
              <p className="hero-subtitle">{invitation.subtitle}</p>

              <p className="hero-tagline">{invitation.tagline}</p>

              <div className="hero-chips">
                <span className="chip">{invitation.shortDate}</span>
                <span className="chip">{invitation.timeDisplay.replace('Around ', '')}</span>
                <span className="chip">{invitation.venue.location}</span>
              </div>

              <div className="hero-actions">
                <a
                  href={invitation.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <MapPinIcon size={16} />
                  <span>Get Directions</span>
                  <ArrowUpRightIcon size={15} />
                </a>

                <a href="#details" className="btn btn-ghost">
                  <span>View Details</span>
                  <ArrowDownIcon size={15} />
                </a>
              </div>
            </div>

            {heroPhoto && (
              <div className="hero-media">
                <button
                  type="button"
                  className="arch-frame"
                  onClick={() => setLightboxIndex(0)}
                  aria-label={`Open cover photo: ${heroPhoto.caption}`}
                >
                  <img
                    src={heroPhoto.src}
                    alt={heroPhoto.alt || heroPhoto.caption}
                    className="arch-img"
                    style={heroPhoto.focus ? { objectPosition: heroPhoto.focus } : undefined}
                  />
                  <span className="arch-expand" aria-hidden="true">
                    <ExpandIcon size={14} />
                  </span>
                </button>
                <span className="arch-caption">{heroPhoto.caption}</span>
              </div>
            )}
          </div>
        </header>

        {/* COUNTDOWN */}
        <section className="section reveal" aria-label="Countdown">
          <div className="countdown-card">
            <p className="section-eyebrow">Counting Down To</p>
            <p className="countdown-date-label">
              {invitation.dateDisplay} · {invitation.timeDisplay}
            </p>
            <Countdown targetISO={invitation.eventStartISO} />
          </div>
        </section>

        {/* DETAILS & FAMILY */}
        <section id="details" className="section reveal">
          <div className="section-heading">
            <p className="section-eyebrow">The Celebration</p>
            <h2 className="section-title">When & Where</h2>
          </div>

          <div className="details-grid">
            <article className="info-card">
              <span className="icon-pill icon-pill-peach">
                <CalendarIcon size={19} />
              </span>
              <p className="info-label">Date</p>
              <h3 className="info-value">{invitation.dateDisplay}</h3>
              <p className="info-sub">Mark your calendar</p>
            </article>

            <article className="info-card">
              <span className="icon-pill icon-pill-lavender">
                <ClockIcon size={19} />
              </span>
              <p className="info-label">Time</p>
              <h3 className="info-value">{invitation.timeDisplay}</h3>
              <p className="info-sub">{invitation.timeNote}</p>
            </article>

            <article className="info-card info-card-wide">
              <div className="venue-card-body">
                <div>
                  <span className="icon-pill icon-pill-peach">
                    <MapPinIcon size={19} />
                  </span>
                  <p className="info-label">Venue</p>
                  <h3 className="info-value">{invitation.venue.name}</h3>
                  <p className="info-sub">{invitation.venue.location}</p>
                </div>

                <div className="venue-actions">
                  <a
                    href={invitation.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <MapPinIcon size={15} />
                    <span>Open Google Maps</span>
                    <ArrowUpRightIcon size={14} />
                  </a>

                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() =>
                      handleCopy(
                        invitation.venue.fullAddress,
                        'Venue address copied'
                      )
                    }
                  >
                    <CopyIcon size={14} />
                    <span>Copy Address</span>
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Calendar Row */}
          <div className="calendar-strip">
            <span className="calendar-strip-text">Save the date to your calendar</span>
            <div className="calendar-strip-actions">
              <a
                href={googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-action"
              >
                <CalendarIcon size={15} />
                <span>Google Calendar</span>
              </a>
              <span className="dot-sep" aria-hidden="true">·</span>
              <button
                type="button"
                className="text-action"
                onClick={handleDownloadCalendar}
              >
                <DownloadIcon size={15} />
                <span>Apple / Outlook (.ics)</span>
              </button>
            </div>
          </div>

          {/* Family Block */}
          <div className="family-card reveal">
            <p className="section-eyebrow">Hosted With Love</p>
            <p className="family-intro">{invitation.hostMessage}</p>

            <div className="family-divider" aria-hidden="true">
              <span />
              <HeartIcon size={14} />
              <span />
            </div>

            <div className="family-list">
              {invitation.family.map((group) => (
                <div key={group.label} className="family-group">
                  <span className="family-role">{group.label}</span>
                  <span className="family-names">{group.names}</span>
                </div>
              ))}
            </div>

            {invitation.bestCompliments?.names && (
              <div className="compliments-wrap">
                <span className="compliments-label">
                  {invitation.bestCompliments.label}
                </span>
                <span className="compliments-names">
                  {invitation.bestCompliments.names}
                </span>
              </div>
            )}

            {invitation.rsvp?.enabled && invitation.rsvp?.url && (
              <div className="rsvp-wrap">
                <a
                  href={invitation.rsvp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>{invitation.rsvp.label}</span>
                  <ArrowUpRightIcon size={15} />
                </a>
              </div>
            )}
          </div>
        </section>

        {/* PHOTO GALLERY (9 cards + hero cover = 10 photos) */}
        <section id="gallery" className="section reveal">
          <div className="section-heading">
            <p className="section-eyebrow">Memories</p>
            <h2 className="section-title">{invitation.galleryHeading}</h2>
            <p className="section-subtitle">{invitation.gallerySubtitle}</p>
          </div>

          <div className="gallery-masonry">
            {galleryPhotos.map((photo, idx) => {
              const fullIndex = idx + 1;
              return (
                <button
                  key={photo.src}
                  type="button"
                  className={`gallery-card gallery-${photo.aspect || 'portrait'}`}
                  onClick={() => setLightboxIndex(fullIndex)}
                  aria-label={`View photo ${fullIndex + 1}: ${photo.caption}`}
                >
                  <div className="gallery-img-wrap">
                    <img
                      src={photo.src}
                      alt={photo.alt || photo.caption}
                      loading="lazy"
                      className="gallery-img"
                      style={photo.focus ? { objectPosition: photo.focus } : undefined}
                    />
                    <span className="gallery-zoom" aria-hidden="true">
                      <ExpandIcon size={14} />
                    </span>
                  </div>
                  <div className="gallery-meta">
                    <span className="gallery-caption">{photo.caption}</span>
                    <span className="gallery-tag">{photo.tag}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* CLOSING & SHARE */}
        <section className="section section-closing reveal">
          <div className="closing-card">
            <p className="closing-eyebrow">{invitation.ageLabel}</p>
            <h2 className="closing-title">We can’t wait to celebrate with you</h2>
            {invitation.closingNote && (
              <p className="closing-note">{invitation.closingNote}</p>
            )}

            <div className="closing-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSendWish}
              >
                <SparkleIcon size={15} />
                <span>
                  {wishCount > 0
                    ? `Wish Sent (${wishCount})`
                    : `Send a Wish`}
                </span>
              </button>

              <button
                type="button"
                className="btn btn-outline"
                onClick={handleShare}
              >
                <ShareIcon size={15} />
                <span>Share Invitation</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          Made with love for <strong>{invitation.name}</strong> ·{' '}
          {invitation.shortDate}
        </p>
      </footer>

      <MusicToggle config={invitation.music} />

      <Lightbox
        photos={invitation.photos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
