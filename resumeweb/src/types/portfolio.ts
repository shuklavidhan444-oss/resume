export type ProjectCategory =
  | 'Nature & Visual Stories'
  | 'Automotive & Bikes'
  | 'Cinematic Edits'
  | 'Creative Experiments';

export type VideoSourceType = 'none' | 'local' | 'youtube' | 'vimeo';

export interface ProjectItem {
  /** Unique identifier used for modal navigation and React keys */
  id: string;
  /** Short editorial slot marker, e.g. "01" */
  index: string;
  /** Display title shown on the gallery card and lightbox */
  title: string;
  /** One of the four curated portfolio categories */
  category: ProjectCategory;
  /** Year or placeholder marker (e.g. "2026" or "YYYY") */
  year: string;
  /** Runtime displayed in monospace timecode format (e.g. "02:14" or "00:00") */
  duration: string;
  /** Framing ratio shown as subtle technical metadata */
  aspectRatio: '16:9' | '2.39:1' | '4:5';
  /** Concise 1–2 sentence summary for the card & lightbox */
  shortDescription: string;
  /** Path to image thumbnail inside /public/images or an external URL */
  thumbnail: string;
  /** Accessible alt text describing the thumbnail frame */
  thumbnailAlt: string;
  /** Set to false once you replace this placeholder with your real project */
  isPlaceholder: boolean;
  /**
   * Video source type:
   * - 'none': opens a clean placeholder preview slate (with optional local file test playback)
   * - 'local': plays a video file placed in /public/videos/... (e.g. "/videos/my-film.mp4")
   * - 'youtube': embeds a YouTube video (full URL, youtu.be link, or video ID)
   * - 'vimeo': embeds a Vimeo video (full URL or numeric video ID)
   */
  videoType: VideoSourceType;
  /** Video path, URL, or ID matching videoType */
  videoSrc: string;
  /** Optional editorial notes displayed in the video lightbox */
  details?: {
    role: string;
    format: string;
    tools: string;
    note: string;
  };
  /** Optional layout emphasis in the "All" editorial gallery */
  featured?: boolean;
}

export interface SkillItem {
  index: string;
  name: string;
  summary: string;
  /** Editable focus note describing how you approach this discipline */
  focusPlaceholder: string;
}

export interface SoftwareItem {
  id: string;
  slotLabel: string;
  name: string;
  role: string;
  isPlaceholder: boolean;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  /** Set to your real URL (e.g. "https://instagram.com/yourhandle"). Leave empty to show editable placeholder state. */
  href: string;
  isPlaceholder: boolean;
}
