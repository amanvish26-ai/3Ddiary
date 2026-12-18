import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';
import './SongPlayer.css';

interface SongPlayerProps {
  videoId: string;
  playing: boolean;
  onTogglePlaying: () => void;
}

/**
 * Plays YouTube audio cleanly without displaying a video window.
 * Keeps a full-size 240x135 YouTube iframe inside the viewport behind the
 * opaque paper backdrop so browser visibility rules never throttle playback,
 * paired with a minimal audio-only pill in the corner.
 */
export const SongPlayer: React.FC<SongPlayerProps> = ({
  videoId,
  playing,
  onTogglePlaying,
}) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isActuallyPlaying, setIsActuallyPlaying] = useState(false);

  const sendCommand = (func: string, args: unknown[] = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({
        event: 'command',
        func,
        args,
      }),
      '*'
    );
  };

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (typeof event.data !== 'string') return;
      if (!event.origin.includes('youtube.com')) return;
      try {
        const data = JSON.parse(event.data) as {
          event?: string;
          info?: number | { playerState?: number };
        };
        if (data.event === 'onReady') {
          if (playing) {
            sendCommand('unMute');
            sendCommand('setVolume', [80]);
            sendCommand('playVideo');
          } else {
            sendCommand('pauseVideo');
          }
        }
        if (data.event === 'onStateChange') {
          const state =
            typeof data.info === 'number' ? data.info : data.info?.playerState;
          if (state === 1) setIsActuallyPlaying(true);
          else if (state === 2 || state === 0) setIsActuallyPlaying(false);
        }
      } catch {
        // Ignore non-JSON messages
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [playing]);

  // Sync play/pause whenever `playing` changes and unlock audio on first gesture if autoplay was paused
  useEffect(() => {
    if (playing) {
      sendCommand('unMute');
      sendCommand('setVolume', [80]);
      sendCommand('playVideo');
    } else {
      sendCommand('pauseVideo');
    }
  }, [playing]);

  useEffect(() => {
    const unlockOnGesture = () => {
      if (playing && !isActuallyPlaying) {
        sendCommand('unMute');
        sendCommand('setVolume', [80]);
        sendCommand('playVideo');
      }
    };
    window.addEventListener('pointerdown', unlockOnGesture);
    return () => window.removeEventListener('pointerdown', unlockOnGesture);
  }, [playing, isActuallyPlaying]);

  const handleLoad = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(JSON.stringify({ event: 'listening' }), '*');
    if (playing) {
      sendCommand('unMute');
      sendCommand('setVolume', [80]);
      sendCommand('playVideo');
    }
  };

  const originParam =
    typeof window !== 'undefined' ? encodeURIComponent(window.location.origin) : '';

  return (
    <>
      {/* Full-size iframe hidden behind the opaque backdrop layer (z-index: 0 < backdrop z-index: 1) */}
      <div className="yt-audio-hidden-frame" aria-hidden="true">
        <iframe
          ref={iframeRef}
          title="Love Story — Taylor Swift"
          src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=1&loop=1&playlist=${videoId}&playsinline=1&rel=0&origin=${originParam}`}
          allow="autoplay; encrypted-media"
          onLoad={handleLoad}
        />
      </div>

      {/* Minimal Audio-Only Pill (no video window) */}
      <button
        type="button"
        className={`song-audio-pill ${playing ? 'is-active' : ''}`}
        onClick={onTogglePlaying}
        title={playing ? 'Pause Love Story' : 'Play Love Story — Taylor Swift'}
      >
        <Music size={13} />
        <span className="song-pill-label">Love Story · Taylor Swift</span>
        <span className="song-pill-icon">
          {playing ? <Pause size={11} /> : <Play size={11} />}
        </span>
      </button>
    </>
  );
};
