import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../../hooks/useReveal';
import { bindMobilePlayback, playVideo, unlockVideo } from '../../utils/videoPlayback';

/**
 * Mobile-safe looping video — mirrors the working Story page player.
 * Do not put CSS transform/filter/animation on ancestors of this element on iOS.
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
  const wantPlay = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduceMotion) return undefined;

    unlockVideo(video);
    if (video.getAttribute('src') !== src) {
      video.src = src;
    }
    video.load();

    const onReady = () => {
      if (wantPlay.current) playVideo(video);
    };

    video.addEventListener('loadeddata', onReady);
    video.addEventListener('canplay', onReady);
    video.addEventListener('canplaythrough', onReady);

    const observer = new IntersectionObserver(
      ([entry]) => {
        wantPlay.current = entry.isIntersecting;
        if (entry.isIntersecting) playVideo(video);
        else video.pause();
      },
      { threshold: 0.01, rootMargin: '200px 0px' },
    );

    observer.observe(video);
    const unbind = bindMobilePlayback(video, () => wantPlay.current);

    // Kick immediately when already on-screen (hero).
    wantPlay.current = true;
    playVideo(video);

    return () => {
      observer.disconnect();
      unbind();
      video.removeEventListener('loadeddata', onReady);
      video.removeEventListener('canplay', onReady);
      video.removeEventListener('canplaythrough', onReady);
    };
  }, [src, reduceMotion]);

  if (reduceMotion) {
    return <div className={`${className} autoplay-video--static`.trim()} aria-hidden="true" />;
  }

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      playsInline
      loop
      autoPlay
      preload="auto"
      controls={false}
      disablePictureInPicture
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
    />
  );
}
