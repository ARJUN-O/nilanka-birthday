import { useEffect, useRef, useState } from 'react';
import { MusicIcon } from './Icons';

export default function MusicToggle({ config }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [waitingForTap, setWaitingForTap] = useState(false);
  const audioRef = useRef(null);
  const btnRef = useRef(null);
  const pausedByUserRef = useRef(false);

  useEffect(() => {
    if (!config?.enabled || !config?.audioUrl) return undefined;

    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.72;
    let active = true;

    const handlePlay = () => {
      if (!active) return;
      setIsPlaying(true);
      setWaitingForTap(false);
    };

    const handlePause = () => {
      if (!active) return;
      setIsPlaying(false);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    const interactionEvents = ['pointerdown', 'touchend', 'click', 'keydown'];

    const removeListeners = () => {
      interactionEvents.forEach((evt) =>
        window.removeEventListener(evt, unlockAndPlay, true)
      );
    };

    // Called synchronously inside a user gesture so Safari / iOS / Chrome allow playback immediately
    const unlockAndPlay = (event) => {
      if (!active || pausedByUserRef.current || !audio.paused) {
        removeListeners();
        return;
      }
      if (btnRef.current && btnRef.current.contains(event.target)) {
        return;
      }
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            removeListeners();
          })
          .catch(() => {
            // Keep listeners active until a gesture succeeds
          });
      }
    };

    if (config.autoplay !== false) {
      const attempt = audio.play();
      if (attempt && typeof attempt.then === 'function') {
        attempt
          .then(() => {
            if (!active) return;
            setIsPlaying(true);
            setWaitingForTap(false);
          })
          .catch(() => {
            if (!active) return;
            setWaitingForTap(true);
            interactionEvents.forEach((evt) =>
              window.addEventListener(evt, unlockAndPlay, {
                capture: true,
                passive: true,
              })
            );
          });
      }
    }

    return () => {
      active = false;
      removeListeners();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.pause();
    };
  }, [config?.enabled, config?.audioUrl, config?.autoplay]);

  if (!config?.enabled || !config?.audioUrl) return null;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      pausedByUserRef.current = true;
      audio.pause();
      setIsPlaying(false);
      setWaitingForTap(false);
      return;
    }

    pausedByUserRef.current = false;
    const attempt = audio.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(() => {
        setIsPlaying(false);
      });
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={config.audioUrl}
        loop
        preload="auto"
        playsInline
      />
      <button
        ref={btnRef}
        type="button"
        className={`music-toggle ${isPlaying ? 'is-playing' : ''} ${waitingForTap ? 'needs-tap' : ''}`}
        onClick={toggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Pause theme music' : 'Play theme music'}
        title={isPlaying ? 'Pause music' : 'Play gentle birthday music'}
      >
        <span className="music-toggle-icon" aria-hidden="true">
          {isPlaying ? (
            <span className="eq-bars">
              <span />
              <span />
              <span />
            </span>
          ) : (
            <MusicIcon size={16} />
          )}
        </span>
        <span className="music-toggle-label">
          {isPlaying
            ? 'Playing'
            : waitingForTap
              ? 'Tap for Music'
              : config.label || 'Play Music'}
        </span>
      </button>
    </>
  );
}
