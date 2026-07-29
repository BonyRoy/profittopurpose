/**
 * iOS Safari needs muted/playsInline as DOM properties (not only attributes)
 * before play() will succeed for autoplay.
 */
export function unlockVideo(video) {
  if (!video) return;
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');
  video.setAttribute('autoplay', '');
}

export function playVideo(video) {
  if (!video) return Promise.resolve();
  unlockVideo(video);
  const result = video.play();
  if (result?.catch) {
    return result.catch(() => undefined);
  }
  return Promise.resolve();
}

/** Retry play after the first user gesture / tab focus (Low Power Mode, iOS). */
export function bindMobilePlayback(video, shouldPlay = () => true) {
  if (!video) return () => {};

  unlockVideo(video);

  const attempt = () => {
    if (shouldPlay()) playVideo(video);
  };

  const events = ['touchstart', 'touchend', 'click', 'scroll', 'visibilitychange', 'pageshow'];
  const onEvent = () => {
    if (document.visibilityState && document.visibilityState !== 'visible') return;
    attempt();
  };

  events.forEach((name) => window.addEventListener(name, onEvent, { passive: true }));
  attempt();

  return () => {
    events.forEach((name) => window.removeEventListener(name, onEvent));
  };
}

export function isCoarsePointer() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(hover: none), (pointer: coarse)').matches;
}
