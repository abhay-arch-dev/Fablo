import { useContext } from 'react';
import { VideoContext, VideoTimeContext, type VideoControls, type VideoTime } from '@/context/VideoContext';

export function useVideo(): VideoControls {
  const ctx = useContext(VideoContext);
  if (!ctx) throw new Error('useVideo must be used inside <VideoProvider>');
  return ctx;
}

/** Subscribe to the playback position. Re-renders ~4×/s while playing — use only where needed. */
export function useVideoTime(): VideoTime {
  return useContext(VideoTimeContext);
}
