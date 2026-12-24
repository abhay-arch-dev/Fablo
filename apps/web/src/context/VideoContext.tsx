import { createContext, useCallback, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import { clamp } from '@/lib/math';

/** Controls and slow-changing state (play/pause, mute). Stable during playback. */
export interface VideoControls {
  videoRef: RefObject<HTMLVideoElement | null>;
  paused: boolean;
  muted: boolean;
  play: () => void;
  pause: () => void;
  toggleMute: () => void;
  seek: (seconds: number) => void;
  /** Spread onto the <video> element so state stays in sync with the media element. */
  videoEvents: {
    onPlay: () => void;
    onPause: () => void;
    onTimeUpdate: () => void;
    onLoadedMetadata: () => void;
  };
}

/** Playback position; changes several times a second, so only the player subscribes. */
export interface VideoTime {
  time: number;
  duration: number;
}

// eslint-disable-next-line react-refresh/only-export-components
export const VideoContext = createContext<VideoControls | null>(null);
// eslint-disable-next-line react-refresh/only-export-components
export const VideoTimeContext = createContext<VideoTime>({ time: 0, duration: 0 });

export function VideoProvider({ children }: { children: ReactNode }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const syncPaused = useCallback(() => setPaused(videoRef.current?.paused ?? true), []);

  const play = useCallback(() => {
    videoRef.current?.play().catch(syncPaused);
  }, [syncPaused]);

  const pause = useCallback(() => videoRef.current?.pause(), []);

  const seek = useCallback((seconds: number) => {
    const v = videoRef.current;
    if (!v?.duration) return;
    v.currentTime = clamp(seconds, 0, v.duration - 0.05);
    setTime(v.currentTime);
  }, []);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) play();
  }, [play]);

  const videoEvents = useMemo(
    () => ({
      onPlay: syncPaused,
      onPause: syncPaused,
      onTimeUpdate: () => setTime(videoRef.current?.currentTime ?? 0),
      onLoadedMetadata: () => setDuration(videoRef.current?.duration ?? 0),
    }),
    [syncPaused],
  );

  const controls = useMemo<VideoControls>(
    () => ({ videoRef, paused, muted, play, pause, toggleMute, seek, videoEvents }),
    [paused, muted, play, pause, toggleMute, seek, videoEvents],
  );
  const position = useMemo<VideoTime>(() => ({ time, duration }), [time, duration]);

  return (
    <VideoContext value={controls}>
      <VideoTimeContext value={position}>{children}</VideoTimeContext>
    </VideoContext>
  );
}
