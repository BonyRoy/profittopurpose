import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../../hooks/useReveal';
import './ScrollVideo.css';

/**
 * Apple-inspired video moments:
 * - scrub: sticky frame, scroll progress drives currentTime + scale
 * - inline: compact size, plays while in view with entrance scale
 */
export default function ScrollVideo({
  src,
  aspect = 'landscape',
  mode = 'scrub',
  fit = 'cover',
  className = '',
}) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const frameRef = useRef(null);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const targetTime = useRef(0);
  const rafId = useRef(0);
  const loaded = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!section || !video || !frame) return undefined;

    const ensureSrc = () => {
      if (!loaded.current && video.dataset.src) {
        video.src = video.dataset.src;
        video.load();
        loaded.current = true;
      }
    };

    if (reduceMotion) {
      ensureSrc();
      return undefined;
    }

    if (mode === 'inline') {
      ensureSrc();
      const observer = new IntersectionObserver(
        ([entry]) => {
          const ratio = entry.intersectionRatio;
          const visible = entry.isIntersecting && ratio > 0.35;
          frame.style.transform = `scale(${visible ? 1 : 0.92})`;
          frame.style.opacity = String(visible ? 1 : 0.7);
          if (visible) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        },
        { threshold: [0, 0.25, 0.35, 0.5, 0.75, 1] },
      );
      observer.observe(section);
      return () => observer.disconnect();
    }

    const onLoaded = () => {
      video.pause();
      if (video.readyState >= 1) video.currentTime = 0;
    };
    video.addEventListener('loadedmetadata', onLoaded);

    const tick = () => {
      if (video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0) {
        const next = targetTime.current;
        if (Math.abs(next - video.currentTime) > 0.03) {
          try {
            video.currentTime = next;
          } catch {
            /* ignore seek race while loading */
          }
        }
      }
      rafId.current = requestAnimationFrame(tick);
    };

    const update = () => {
      const rect = section.getBoundingClientRect();
      const total = Math.max(section.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const progress = scrolled / total;

      if (progress > 0.01) ensureSrc();

      if (video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0) {
        targetTime.current = progress * Math.max(video.duration - 0.05, 0);
      }

      const scale = 0.86 + progress * 0.14;
      const lift = (1 - progress) * 16;
      frame.style.transform = `translate3d(0, ${lift}px, 0) scale(${scale})`;
      frame.style.opacity = String(0.75 + progress * 0.25);
    };

    let scrolling = false;
    const onScroll = () => {
      if (scrolling) return;
      scrolling = true;
      requestAnimationFrame(() => {
        update();
        scrolling = false;
      });
    };

    ensureSrc();
    update();
    rafId.current = requestAnimationFrame(tick);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      video.removeEventListener('loadedmetadata', onLoaded);
    };
  }, [reduceMotion, src, mode]);

  return (
    <section
      ref={sectionRef}
      className={`scroll-video scroll-video--${aspect} scroll-video--${mode} scroll-video--fit-${fit} ${className}`.trim()}
      aria-label={mode === 'scrub' ? 'Scroll to play video' : 'Product video'}
    >
      <div className="scroll-video__sticky">
        <div ref={frameRef} className="scroll-video__frame">
          {reduceMotion ? (
            <div className="scroll-video__fallback" aria-hidden="true" />
          ) : (
            <video
              ref={videoRef}
              className="scroll-video__media"
              data-src={src}
              muted
              playsInline
              loop={mode === 'inline'}
              preload="metadata"
              aria-hidden="true"
            />
          )}
        </div>
      </div>
    </section>
  );
}
