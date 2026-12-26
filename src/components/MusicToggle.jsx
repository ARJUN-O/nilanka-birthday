import { useCallback, useEffect, useRef, useState } from 'react';
import { createMusicBoxPlayer } from '../utils/musicBox';
import { MusicIcon } from './Icons';

export default function MusicToggle({ config }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef(null);
  const audioRef = useRef(null);
  const btnRef = useRef(null);
  const pausedByUserRef = useRef(false);
  const isPlayingRef = useRef(false);

  const hasCustomFile = Boolean(config?.audioUrl);
  const shouldAutoplay = config?.autoplay !== false;

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const tryStart = useCallback(async () => {
    if (pausedByUserRef.current || isPlayingRef.current) return true;

    if (hasCustomFile && audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        return true;
      } catch {
        return false;
      }
    }

    const player = playerRef.current;
    if (!player) return false;

    const started = await player.start();
    if (started) {
      setIsPlaying(true);
    }
    return started;
  }, [hasCustomFile]);

  useEffect(() => {
    if (!config?.enabled) return undefined;

    if (hasCustomFile) {
      const audio = new Audio(config.audioUrl);
      audio.loop = true;
      audio.volume = 0.55;
      audioRef.current = audio;
    } else {
      playerRef.current = createMusicBoxPlayer();
    }

    let cancelled = false;
    const interactionEvents = ['pointerdown', 'touchend', 'click', 'keydown'];

    const removeInteractionListeners = () => {
      interactionEvents.forEach((evt) =>
        window.removeEventListener(evt, handleFirstInteraction, true)
      );
    };

    const handleFirstInteraction = async (event) => {
      if (cancelled || pausedByUserRef.current || isPlayingRef.current) {
        removeInteractionListeners();
        return;
      }
      // Let the toggle button handle its own click without double-triggering
      if (btnRef.current && btnRef.current.contains(event.target)) {
        return;
      }
      const started = await tryStart();
      if (started) {
        removeInteractionListeners();
      }
    };

    if (shouldAutoplay) {
      tryStart().then((started) => {
        if (!cancelled && !started && !pausedByUserRef.current) {
          interactionEvents.forEach((evt) =>
            window.addEventListener(evt, handleFirstInteraction, {
              capture: true,
              passive: true,
            })
          );
        }
      });
    }

    return () => {
      cancelled = true;
      removeInteractionListeners();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [config?.enabled, config?.audioUrl, hasCustomFile, shouldAutoplay, tryStart]);

  if (!config?.enabled) return null;

  const toggle = async () => {
    if (hasCustomFile && audioRef.current) {
      if (isPlaying) {
        pausedByUserRef.current = true;
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        pausedByUserRef.current = false;
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
      return;
    }

    const player = playerRef.current;
    if (!player) return;

    if (isPlaying) {
      pausedByUserRef.current = true;
      player.stop();
      setIsPlaying(false);
    } else {
      pausedByUserRef.current = false;
      const started = await player.start();
      setIsPlaying(started);
    }
  };

  return (
    <button
      ref={btnRef}
      type="button"
      className={`music-toggle ${isPlaying ? 'is-playing' : ''}`}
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
        {isPlaying ? 'Playing' : config.label || 'Play Music'}
      </span>
    </button>
  );
}
