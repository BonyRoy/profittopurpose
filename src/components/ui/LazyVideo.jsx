import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../../hooks/useReveal';
import './LazyVideo.css';

function tryPlay(video) {
  const play = video.play();
  if (play?.catch) play.catch(() => {});
}

export default function LazyVideo({ src, className = '', poster }) {
  const ref = useRef(null);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    const video = ref.current;
    if (!video || reduceMotion) return undefined;

    const onCanPlay = () => {
      if (video.dataset.shouldPlay === '1') tryPlay(video);
    };

    video.addEventListener('canplay', onCanPlay);
    video.load();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.dataset.shouldPlay = '1';
          tryPlay(video);
        } else {
          video.dataset.shouldPlay = '0';
          video.pause();
        }
      },
      { threshold: 0.1, rootMargin: '120px 0px' },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener('canplay', onCanPlay);
    };
  }, [reduceMotion, src]);

  if (reduceMotion) {
    return (
      <div className={`lazy-video lazy-video--static ${className}`.trim()} aria-hidden="true" />
    );
  }

  return (
    <video
      ref={ref}
      className={`lazy-video ${className}`.trim()}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      aria-hidden="true"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
