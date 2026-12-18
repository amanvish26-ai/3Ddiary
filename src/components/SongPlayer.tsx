import React, { useEffect, useRef, useState } from 'react';
import './SongPlayer.css';

interface SongPlayerProps {
  videoId: string;
  playing: boolean;
}

/**
 * Plays YouTube audio cleanly without displaying any video box or bottom floating button,
 * so mobile page-turn controls remain completely unobstructed.
 */
export const SongPlayer: React.FC<SongPlayerProps> = ({ videoId, playing }) => {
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
    <div className="yt-audio-hidden-frame" aria-hidden="true">
      <iframe
        ref={iframeRef}
        title="Love Story — Taylor Swift"
        src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=1&loop=1&playlist=${videoId}&playsinline=1&rel=0&origin=${originParam}`}
        allow="autoplay; encrypted-media"
        onLoad={handleLoad}
      />
    </div>
  );
};
