import { useEffect, useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';

export default function Lightbox({ photos, activeIndex, onClose, onNavigate }) {
  const touchStartX = useRef(null);
  const photo = photos[activeIndex];

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, photos.length, onClose, onNavigate]);

  if (activeIndex === null || !photo) return null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) onNavigate((activeIndex + 1) % photos.length);
    else onNavigate((activeIndex - 1 + photos.length) % photos.length);
  };

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${activeIndex + 1} of ${photos.length}: ${photo.caption}`}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="lightbox-topbar" onClick={(e) => e.stopPropagation()}>
        <span className="lightbox-counter">
          {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          className="lightbox-icon-btn"
          onClick={onClose}
          aria-label="Close photo viewer"
        >
          <CloseIcon size={20} />
        </button>
      </div>

      <button
        type="button"
        className="lightbox-nav lightbox-prev"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((activeIndex - 1 + photos.length) % photos.length);
        }}
        aria-label="Previous photo"
      >
        <ChevronLeftIcon size={24} />
      </button>

      <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
        <img src={photo.src} alt={photo.alt || photo.caption} className="lightbox-img" />
        <figcaption className="lightbox-caption">
          <span>{photo.caption}</span>
        </figcaption>
      </figure>

      <button
        type="button"
        className="lightbox-nav lightbox-next"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((activeIndex + 1) % photos.length);
        }}
        aria-label="Next photo"
      >
        <ChevronRightIcon size={24} />
      </button>
    </div>
  );
}
