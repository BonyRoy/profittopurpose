import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../../hooks/useReveal';
import { bindMobilePlayback, playVideo, unlockVideo } from '../../utils/videoPlayback';
import './LazyVideo.css';

export default function LazyVideo({ src, className = '', poster }) {
  const ref = useRef(null);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const wantPlay = useRef(true);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduceMotion) return undefined;

    unlockVideo(video);
    video.src = src;
    video.load();

    const onReady = () => {
      if (wantPlay.current) playVideo(video);
    };

    video.addEventListener('loadeddata', onReady);
    video.addEventListener('canplay', onReady);

    const observer = new IntersectionObserver(
      ([entry]) => {
        wantPlay.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          playVideo(video);
        } else {
          video.pause();
        }
      },
      { threshold: 0.01, rootMargin: '200px 0px' },
    );

    observer.observe(video);
    const unbind = bindMobilePlayback(video, () => wantPlay.current);
    playVideo(video);

    return () => {
      observer.disconnect();
      unbind();
      video.removeEventListener('loadeddata', onReady);
      video.removeEventListener('canplay', onReady);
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
      src={src}
      muted
      defaultMuted
      loop
      playsInline
      autoPlay
      preload="auto"
      controls={false}
      disablePictureInPicture
      aria-hidden="true"
    />
  );
}
