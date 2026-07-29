/**
 * Force the properties iOS Safari requires for muted autoplay (attributes alone are not enough).
 */
export function unlockVideo(video) {
  if (!video) return;
  video.muted = true;
  video.defaultMuted = true;
  video.volume = 0;
  video.playsInline = true;
  video.autoplay = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', 'true');
  video.setAttribute('autoplay', '');
}

/** Start muted autoplay from useEffect — no tap required. */
export function playVideo(video) {
  if (!video) return Promise.resolve();
  unlockVideo(video);
  try {
    const result = video.play();
    if (result?.catch) return result.catch(() => undefined);
    return Promise.resolve(result);
  } catch {
    return Promise.resolve();
  }
}
