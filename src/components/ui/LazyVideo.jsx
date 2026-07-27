import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../../hooks/useReveal';
import './LazyVideo.css';

export default function LazyVideo({ src, className = '', poster }) {
  const ref = useRef(null);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    const video = ref.current;
    if (!video || reduceMotion) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.dataset.src && !video.src) {
            video.src = video.dataset.src;
            video.load();
          }
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion]);

  if (reduceMotion) {
    return (
      <div className={`lazy-video lazy-video--static ${className}`.trim()} aria-hidden="true" />
    );
  }

  return (
    <video
      ref={ref}
      className={`lazy-video ${className}`.trim()}
      data-src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    />
  );
}
