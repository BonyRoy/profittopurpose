import { useEffect, useRef } from 'react';
import { useMediaQuery, useReveal } from '../hooks/useReveal';
import { bindMobilePlayback, playVideo, unlockVideo } from '../utils/videoPlayback';
import { ASSETS, STORY, WHY } from '../data/content';
import './pages.css';
import './Story.css';

function StoryVideo({ src }) {
  const ref = useRef(null);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const wantPlay = useRef(false);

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
        if (entry.isIntersecting) playVideo(video);
        else video.pause();
      },
      { threshold: [0, 0.1, 0.4, 1], rootMargin: '120px 0px' },
    );

    observer.observe(video);
    const unbind = bindMobilePlayback(video, () => wantPlay.current);

    return () => {
      observer.disconnect();
      unbind();
      video.removeEventListener('loadeddata', onReady);
      video.removeEventListener('canplay', onReady);
    };
  }, [src, reduceMotion]);

  return (
    <video
      ref={ref}
      className="story-video"
      src={src}
      muted
      defaultMuted
      playsInline
      loop
      autoPlay
      preload="auto"
      controls={false}
      disablePictureInPicture
      aria-label="Profit to Purpose story video"
    />
  );
}

function StoryBlock({ eyebrow, title, children, className = '' }) {
  const { ref, className: revealClass } = useReveal();
  return (
    <div ref={ref} className={`story-block ${revealClass} ${className}`.trim()}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
}

export default function Story() {
  return (
    <div className="page-shell story-page">
      <div className="container story-page__layout">
        <div className="story-page__top">
          <div className="story-page__copy">
            <header className="story-page__hero">
              <p className="eyebrow">Our story</p>
              <h1>{STORY.title}</h1>
              <p className="lead">{STORY.paragraphs[2]}</p>
            </header>

            <div className="story-page__intro prose">
              {STORY.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <aside className="story-page__media">
            <StoryVideo src={ASSETS.videos.product} />
          </aside>
        </div>

        <StoryBlock
          className="story-page__belief"
          eyebrow="Our belief"
          title="Profit is a tool—not the destination"
        >
          <div className="prose">
            {STORY.belief.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {STORY.closing.map((p) => (
              <p key={p} className="prose__emphasis">
                {p}
              </p>
            ))}
            <div className="mantra">
              {STORY.mantra.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
            <p className="prose__finale">{STORY.finale}</p>
          </div>
        </StoryBlock>

        <StoryBlock className="story-page__why" eyebrow="Part 1" title={WHY.part1.title}>
          <div className="prose">
            {WHY.part1.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </StoryBlock>
      </div>
    </div>
  );
}
