# Vidhan Shukla — Video Editor & Visual Storyteller

A minimalist, cinematic portfolio built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, positioned for international freelance clients, independent filmmakers, content creators, production studios, and creative agencies.

## Quick Start

```bash
npm.cmd install
npm.cmd run dev
```

*(If PowerShell allows npm scripts, `npm install` and `npm run dev` also work.)*

Build for production:

```bash
npm.cmd run build
npm.cmd run preview
```

## Where to Edit Content

Everything—copy, availability, contact details, projects, video links, thumbnails, software, and social profiles—is centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts):

1. **Profile & Availability (`SITE_PROFILE`)**: Replace `email` (`hello@yourdomain.com`) with your real address and set `isEmailPlaceholder: false`. Availability defaults to `"Available for freelance projects worldwide."`
2. **Hero (`HERO_CONTENT`)**: Optionally set `backgroundVideoSrc` to a muted looping MP4 showreel placed inside `public/videos/`.
3. **Projects (`PROJECTS`)**: All 8 slots (2 per category) are editable placeholders with no fake links:
   - **Local video**: Put your `.mp4` or `.webm` inside `public/videos/`, then set `isPlaceholder: false`, `videoType: 'local'`, `videoSrc: '/videos/my-film.mp4'`.
   - **YouTube embed**: Set `isPlaceholder: false`, `videoType: 'youtube'`, `videoSrc: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID'`.
   - **Vimeo embed**: Set `isPlaceholder: false`, `videoType: 'vimeo'`, `videoSrc: 'https://vimeo.com/YOUR_VIDEO_ID'`.
   - **Thumbnails**: Replace images inside `public/images/` or update each project's `thumbnail` path.
4. **About (`ABOUT_CONTENT`)**: Optionally set `portraitImage: '/images/your-portrait.jpg'` for the 4:5 portrait/still frame.
5. **Capabilities & Software (`SKILLS`, `SOFTWARE_LIST`)**: Lists Vidhan's 4 core specialisations and highlights **CapCut** as the primary editing suite, plus an open optional slot for future tools.
6. **Social Links (`SOCIAL_LINKS`)**: Add your Instagram, YouTube, Vimeo, or other URLs and set `isPlaceholder: false`.
