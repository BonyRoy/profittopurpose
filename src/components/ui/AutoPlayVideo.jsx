import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../../hooks/useReveal';
import { playVideo, unlockVideo } from '../../utils/videoPlayback';

/**
 * iPhone-safe muted autoplay via useEffect (no tap).
 * Keep ancestors free of CSS filter/transform.
 */
export default function AutoPlayVideo({
  src,
  className = '',
  poster,
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden = true,
}) {
  const ref = useRef(null);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const setVideoRef = (node) => {
    ref.current = node;
    if (node) unlockVideo(node);
  };

  useEffect(() => {
    const video = ref.current;
    if (!video || reduceMotion) return undefined;

    unlockVideo(video);
    video.src = src;
    video.load();

    const start = () => {
      unlockVideo(video);
      return playVideo(video);
    };

    // Immediate + event-driven attempts (iOS often needs canplay timing).
    start();
    video.addEventListener('loadedmetadata', start);
    video.addEventListener('loadeddata', start);
    video.addEventListener('canplay', start);
    video.addEventListener('canplaythrough', start);

    // Short retry window without any user gesture.
    const timers = [50, 150, 400, 800, 1600, 3000].map((ms) =>
      window.setTimeout(() => {
        if (video.paused) start();
      }, ms),
    );

    const onVisible = () => {
      if (document.visibilityState === 'visible' && video.paused) start();
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('pageshow', onVisible);

    return () => {
      timers.forEach(clearTimeout);
      video.removeEventListener('loadedmetadata', start);
      video.removeEventListener('loadeddata', start);
      video.removeEventListener('canplay', start);
      video.removeEventListener('canplaythrough', start);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('pageshow', onVisible);
    };
  }, [src, reduceMotion]);

  if (reduceMotion) {
    return <div className={`${className} autoplay-video--static`.trim()} aria-hidden="true" />;
  }

  return (
    <video
      ref={setVideoRef}
      className={className}
      src={src}
      poster={poster}
      muted
      autoPlay
      loop
      playsInline
      preload="auto"
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
    />
  );
}
