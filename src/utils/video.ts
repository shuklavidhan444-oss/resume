import type { VideoSourceType } from '../types/portfolio';

/**
 * Extracts a clean YouTube video ID from standard watch URLs,
 * youtu.be short links, shorts URLs, embed URLs, or bare 11-char IDs.
 */
export function getYouTubeEmbedUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  let videoId: string | null = null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    videoId = trimmed;
  } else {
    try {
      const parsed = new URL(trimmed);
      if (parsed.hostname.includes('youtu.be')) {
        videoId = parsed.pathname.replace(/^\//, '').split('/')[0] || null;
      } else if (parsed.searchParams.has('v')) {
        videoId = parsed.searchParams.get('v');
      } else {
        const match = parsed.pathname.match(/\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
        if (match) videoId = match[1];
      }
    } catch {
      const fallback = trimmed.match(/([a-zA-Z0-9_-]{11})/);
      if (fallback) videoId = fallback[1];
    }
  }

  if (!videoId) return null;
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&color=white`;
}

/**
 * Extracts a Vimeo numeric ID from standard URLs, player URLs,
 * or bare IDs and returns a clean embed URL.
 */
export function getVimeoEmbedUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  let videoId: string | null = null;
  if (/^\d+$/.test(trimmed)) {
    videoId = trimmed;
  } else {
    const match = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (match) videoId = match[1];
  }

  if (!videoId) return null;
  return `https://player.vimeo.com/video/${videoId}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`;
}

export function isPlayableSource(videoType: VideoSourceType, videoSrc: string): boolean {
  if (!videoSrc.trim() || videoType === 'none') return false;
  if (videoType === 'youtube') return Boolean(getYouTubeEmbedUrl(videoSrc));
  if (videoType === 'vimeo') return Boolean(getVimeoEmbedUrl(videoSrc));
  return true;
}

/**
 * Formats seconds into cinema-style MM:SS timecode.
 */
export function formatTimecode(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
