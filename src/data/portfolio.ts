import type {
  ProjectCategory,
  ProjectItem,
  SkillItem,
  SocialLinkItem,
  SoftwareItem,
} from '../types/portfolio';

/**
 * ============================================================================
 *  VIDHAN SHUKLA — PORTFOLIO CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 *  Update project slots, video links, thumbnails, contact email, social links,
 *  and portrait image directly in this file. No component edits are required.
 */

export const SITE_PROFILE = {
  /** Full name / brand wordmark */
  name: 'Vidhan Shukla',
  /** Compact monogram displayed beside the wordmark */
  monogram: 'VS',
  /** Professional title */
  role: 'Video Editor & Visual Storyteller',
  /** International freelance availability indicator */
  availability: 'Available for freelance projects worldwide.',
  /** Editable base location or remote note */
  location: 'Remote · Worldwide',
  /** Primary contact email — replace with your real address */
  email: 'hello@yourdomain.com',
  /** Set to false after replacing with your real email address */
  isEmailPlaceholder: true,
};

export const HERO_CONTENT = {
  eyebrow: 'VIDEO EDITOR & VISUAL STORYTELLER',
  headlineLine1: 'Every frame',
  headlineLine2: 'has a story.',
  description:
    'I turn raw footage into visual experiences worth remembering.',
  primaryCta: 'EXPLORE MY WORK',
  secondaryCta: "LET'S CONNECT",
  /**
   * Background visual inside /public/images.
   * Optionally set backgroundVideoSrc to a muted looping MP4 showreel
   * (e.g. '/videos/showreel.mp4') once your reel is ready.
   */
  backgroundImage: '/images/hero-reel.jpg',
  backgroundImageAlt: 'Abstract cinematic light and dark lens silhouette background',
  backgroundVideoSrc: '',
  /** Subtle corner framing caption */
  frameLabel: 'INDEPENDENT POST-PRODUCTION · REMOTE WORLDWIDE',
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Nature & Visual Stories',
  'Automotive & Bikes',
  'Cinematic Edits',
  'Creative Experiments',
];

/**
 * Editable portfolio slots — 2 per category.
 * Replace each slot with your real title, summary, thumbnail, and video source
 * (local MP4/WebM in /public/videos, YouTube URL, or Vimeo URL), then set
 * `isPlaceholder: false`.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'nature-slot-01',
    index: '01',
    title: 'Nature Film 01 — Replace With Title',
    category: 'Nature & Visual Stories',
    year: 'YYYY',
    duration: '00:00',
    aspectRatio: '16:9',
    shortDescription:
      'Placeholder slot for an atmospheric nature film or visual story shaped through quiet pacing, natural ambience, and considered colour.',
    thumbnail: '/images/thumb-nature.jpg',
    thumbnailAlt: 'Atmospheric misty mountain ridge at twilight placeholder frame',
    isPlaceholder: true,
    videoType: 'none',
    videoSrc: '',
    featured: true,
    details: {
      role: 'Editing, Colour & Sound Design [Editable]',
      format: '4K / 24fps [Editable]',
      tools: 'CapCut',
      note: 'Replace this note with the mood, location, pacing approach, or storytelling intent behind your nature film.',
    },
  },
  {
    id: 'automotive-slot-01',
    index: '02',
    title: 'Automotive & Motorcycle 01 — Replace With Title',
    category: 'Automotive & Bikes',
    year: 'YYYY',
    duration: '00:00',
    aspectRatio: '2.39:1',
    shortDescription:
      'Placeholder slot for a high-energy car or motorcycle edit driven by rhythm, exhaust texture, speed ramps, and kinetic sound design.',
    thumbnail: '/images/thumb-automotive.jpg',
    thumbnailAlt: 'Moody dark silhouette of a motorcycle in low-key studio light placeholder frame',
    isPlaceholder: true,
    videoType: 'none',
    videoSrc: '',
    details: {
      role: 'Editing, Rhythm & Sound Sync [Editable]',
      format: '2.39:1 / 24fps [Editable]',
      tools: 'CapCut',
      note: 'Share how you shaped visual tension, mechanical sound design, and cut timing for this automotive or motorcycle edit.',
    },
  },
  {
    id: 'cinematic-slot-01',
    index: '03',
    title: 'Cinematic Edit 01 — Replace With Title',
    category: 'Cinematic Edits',
    year: 'YYYY',
    duration: '00:00',
    aspectRatio: '16:9',
    shortDescription:
      'Placeholder slot for a narrative cut, documentary montage, or mood-driven piece built around emotion, light, and score.',
    thumbnail: '/images/thumb-cinematic.jpg',
    thumbnailAlt: 'Dramatic chiaroscuro light cutting across minimalist concrete architecture placeholder frame',
    isPlaceholder: true,
    videoType: 'none',
    videoSrc: '',
    details: {
      role: 'Story Structure, Editing & Grade [Editable]',
      format: '16:9 / 24fps [Editable]',
      tools: 'CapCut',
      note: 'Outline the emotional arc, music cue choices, or visual direction behind this cinematic sequence.',
    },
  },
  {
    id: 'experiments-slot-01',
    index: '04',
    title: 'Creative Experiment 01 — Replace With Title',
    category: 'Creative Experiments',
    year: 'YYYY',
    duration: '00:00',
    aspectRatio: '16:9',
    shortDescription:
      'Placeholder slot for visual studies, inventive transitions, match-cuts, rhythmic experiments, or abstract motion explorations.',
    thumbnail: '/images/thumb-experiments.jpg',
    thumbnailAlt: 'Abstract optical light refraction through smoked glass placeholder frame',
    isPlaceholder: true,
    videoType: 'none',
    videoSrc: '',
    featured: true,
    details: {
      role: 'Concept, Visual Transitions & Edit [Editable]',
      format: 'Custom / Experimental [Editable]',
      tools: 'CapCut',
      note: 'Share the creative prompt or technique explored — such as pacing shifts, masking, optical transitions, or sound-first cutting.',
    },
  },
  {
    id: 'nature-slot-02',
    index: '05',
    title: 'Nature Film 02 — Replace With Title',
    category: 'Nature & Visual Stories',
    year: 'YYYY',
    duration: '00:00',
    aspectRatio: '16:9',
    shortDescription:
      'Second placeholder slot for outdoor visual storytelling, landscape montages, or contemplative documentary-style nature pieces.',
    thumbnail: '/images/thumb-nature.jpg',
    thumbnailAlt: 'Atmospheric misty mountain ridge at twilight placeholder frame',
    isPlaceholder: true,
    videoType: 'none',
    videoSrc: '',
    details: {
      role: 'Editing & Soundscape [Editable]',
      format: '4K / 24fps [Editable]',
      tools: 'CapCut',
      note: 'Replace with your own project notes once your video file or YouTube/Vimeo link is attached.',
    },
  },
  {
    id: 'automotive-slot-02',
    index: '06',
    title: 'Automotive & Motorcycle 02 — Replace With Title',
    category: 'Automotive & Bikes',
    year: 'YYYY',
    duration: '00:00',
    aspectRatio: '2.39:1',
    shortDescription:
      'Second placeholder slot for night rollers, garage features, motorcycle reels, or dynamic automotive visual stories.',
    thumbnail: '/images/thumb-automotive.jpg',
    thumbnailAlt: 'Moody dark silhouette of a motorcycle in low-key studio light placeholder frame',
    isPlaceholder: true,
    videoType: 'none',
    videoSrc: '',
    details: {
      role: 'Editing, Sound Mixing & Colour [Editable]',
      format: '2.39:1 / 24fps [Editable]',
      tools: 'CapCut',
      note: 'Replace with your shoot context, camera format, or edit breakdown.',
    },
  },
  {
    id: 'cinematic-slot-02',
    index: '07',
    title: 'Cinematic Edit 02 — Replace With Title',
    category: 'Cinematic Edits',
    year: 'YYYY',
    duration: '00:00',
    aspectRatio: '16:9',
    shortDescription:
      'Second placeholder slot for documentary shorts, visual essays, travel sequences, or brand mood films.',
    thumbnail: '/images/thumb-cinematic.jpg',
    thumbnailAlt: 'Dramatic chiaroscuro light cutting across minimalist concrete architecture placeholder frame',
    isPlaceholder: true,
    videoType: 'none',
    videoSrc: '',
    details: {
      role: 'Editing & Pacing [Editable]',
      format: '16:9 / 24fps [Editable]',
      tools: 'CapCut',
      note: 'Add a short reflection on rhythm, sound layering, or shot selection once your video is published.',
    },
  },
  {
    id: 'experiments-slot-02',
    index: '08',
    title: 'Creative Experiment 02 — Replace With Title',
    category: 'Creative Experiments',
    year: 'YYYY',
    duration: '00:00',
    aspectRatio: '16:9',
    shortDescription:
      'Second placeholder slot for playful transitions, visual essays, colour studies, or short-form creative explorations.',
    thumbnail: '/images/thumb-experiments.jpg',
    thumbnailAlt: 'Abstract optical light refraction through smoked glass placeholder frame',
    isPlaceholder: true,
    videoType: 'none',
    videoSrc: '',
    details: {
      role: 'Visual Exploration [Editable]',
      format: 'Experimental [Editable]',
      tools: 'CapCut',
      note: 'Document the creative intention or editing challenge behind this experimental cut.',
    },
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'ABOUT ME',
  headlineLine1: 'Behind every frame,',
  headlineLine2: "there's a story.",
  description:
    "I'm Vidhan Shukla, an independent video editor passionate about cinematic storytelling, visual aesthetics and creative experimentation. I enjoy exploring different styles of editing, from automotive visuals and nature films to cinematic and documentary storytelling. My goal is to create videos that don't just look good, but make people feel something.",
  /** Optional portrait or behind-the-scenes image path inside /public/images */
  portraitImage: '',
  portraitAlt: 'Portrait of Vidhan Shukla or editing workspace placeholder frame',
  details: [
    { label: 'Focus', value: 'Cinematic Editing & Visual Storytelling' },
    { label: 'Specialisations', value: 'Cinematic · Automotive · Nature · Documentary' },
    { label: 'Availability', value: 'Freelance Worldwide' },
  ],
};

/**
 * Core creative specialisations (01–04) paired with essential post-production
 * craft (05–08). Fully editable inside src/data/portfolio.ts.
 */
export const SKILLS: SkillItem[] = [
  {
    index: '01',
    name: 'Cinematic Video Editing',
    summary:
      'Shaping raw footage into cohesive, emotionally resonant sequences with intentional rhythm and visual restraint.',
    focusPlaceholder: 'Core Specialisation · Narrative & Mood',
  },
  {
    index: '02',
    name: 'Automotive & Motorcycle Edits',
    summary:
      'High-energy car and motorcycle cuts driven by movement, engine texture, speed ramps, and precise audio sync.',
    focusPlaceholder: 'Core Specialisation · Motion & Rhythm',
  },
  {
    index: '03',
    name: 'Nature Films',
    summary:
      'Quiet, atmospheric outdoor storytelling built around landscape scale, natural soundscapes, and unhurried pacing.',
    focusPlaceholder: 'Core Specialisation · Atmosphere & Pacing',
  },
  {
    index: '04',
    name: 'Documentary & Visual Storytelling',
    summary:
      'Structuring real moments and unscripted footage into honest visual narratives that hold attention and emotion.',
    focusPlaceholder: 'Core Specialisation · Story & Structure',
  },
  {
    index: '05',
    name: 'Colour Grading',
    summary:
      'Balancing contrast, tone, and visual cohesion to give every cut a refined, film-inspired atmosphere.',
    focusPlaceholder: 'Post-Production · Tone & Mood',
  },
  {
    index: '06',
    name: 'Sound Design',
    summary:
      'Layering ambience, foley, risers, and subtle texture to add physical depth and emotional presence.',
    focusPlaceholder: 'Post-Production · Texture & Depth',
  },
  {
    index: '07',
    name: 'Visual Transitions',
    summary:
      'Thoughtful match cuts, motion bridges, and seamless pacing choices that elevate flow without distraction.',
    focusPlaceholder: 'Post-Production · Flow & Continuity',
  },
  {
    index: '08',
    name: 'Music Synchronisation',
    summary:
      'Editing on breath, cadence, and musical dynamics so imagery moves naturally alongside sound.',
    focusPlaceholder: 'Post-Production · Timing & Cadence',
  },
];

/**
 * Software & Edit Suite.
 * Highlights CapCut as Vidhan's primary editing platform, plus an optional
 * editable slot if additional tools are adopted later.
 */
export const SOFTWARE_LIST: SoftwareItem[] = [
  {
    id: 'sw-capcut',
    slotLabel: 'PRIMARY SUITE',
    name: 'CapCut',
    role: 'End-to-end editing, colour adjustment, speed ramping, sound layering, transitions, titles & multi-format delivery.',
    isPlaceholder: false,
  },
  {
    id: 'sw-optional-01',
    slotLabel: 'OPEN SLOT',
    name: 'Additional Tool (Optional)',
    role: 'Add any future tool you adopt inside src/data/portfolio.ts.',
    isPlaceholder: true,
  },
];

export const CONTACT_CONTENT = {
  eyebrow: 'CONTACT',
  headline: 'Have a story worth telling?',
  description: "Let's create something worth remembering.",
  primaryButtonLabel: 'START A PROJECT',
  secondaryNote:
    'Open to collaborations with independent filmmakers, content creators, production studios, creative agencies, and international brands — working remotely across time zones.',
};

/**
 * Editable social & contact links.
 * Replace `href` with your real URL and set `isPlaceholder: false`.
 */
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'email',
    label: 'Direct Email',
    handle: SITE_PROFILE.email,
    href: `mailto:${SITE_PROFILE.email}`,
    isPlaceholder: SITE_PROFILE.isEmailPlaceholder,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@yourhandle',
    href: '',
    isPlaceholder: true,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@yourchannel',
    href: '',
    isPlaceholder: true,
  },
  {
    id: 'vimeo',
    label: 'Vimeo / Other',
    handle: 'Add link in portfolio.ts',
    href: '',
    isPlaceholder: true,
  },
];
