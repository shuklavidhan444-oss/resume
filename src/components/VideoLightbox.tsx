import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Film,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import {
  formatTimecode,
  getVimeoEmbedUrl,
  getYouTubeEmbedUrl,
  isPlayableSource,
} from '../utils/video';
import { CINEMA_EASE } from './MotionPrimitives';

interface VideoLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export function VideoLightbox({
  project,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: VideoLightboxProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [previewObjectUrl, setPreviewObjectUrl] = useState<string | null>(null);
  const [previewFileName, setPreviewFileName] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoError, setVideoError] = useState(false);

  // Clean up object URL when modal closes or switches projects
  useEffect(() => {
    return () => {
      if (previewObjectUrl) {
        URL.revokeObjectURL(previewObjectUrl);
      }
    };
  }, [previewObjectUrl]);

  useEffect(() => {
    // Reset preview and playback state when switching project
    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
    }
    setPreviewObjectUrl(null);
    setPreviewFileName('');
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setVideoError(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project?.id]);

  // Body scroll lock & keyboard shortcuts
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNext();
      } else if (e.key === 'ArrowLeft') {
        onPrev();
      } else if (e.key === ' ' && videoRef.current) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== 'BUTTON' && tag !== 'INPUT') {
          e.preventDefault();
          const vid = videoRef.current;
          if (vid.paused) {
            void vid.play();
            setIsPlaying(true);
          } else {
            vid.pause();
            setIsPlaying(false);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onNext, onPrev]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleSeek = (e: ChangeEvent<HTMLInputElement>) => {
    const vid = videoRef.current;
    if (!vid) return;
    const next = Number(e.target.value);
    vid.currentTime = next;
    setCurrentTime(next);
  };

  const handleFullscreen = () => {
    const container = playerContainerRef.current;
    if (!container) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (container.requestFullscreen) {
      void container.requestFullscreen();
    }
  };

  const handleLocalPreviewFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
    }
    const url = URL.createObjectURL(file);
    setPreviewObjectUrl(url);
    setPreviewFileName(file.name);
    setVideoError(false);
    setIsPlaying(true);
    e.target.value = '';
  };

  const clearPreviewFile = () => {
    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
    }
    setPreviewObjectUrl(null);
    setPreviewFileName('');
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setVideoError(false);
  };

  const configuredPlayable =
    project && isPlayableSource(project.videoType, project.videoSrc);
  const youtubeUrl =
    project?.videoType === 'youtube' ? getYouTubeEmbedUrl(project.videoSrc) : null;
  const vimeoUrl =
    project?.videoType === 'vimeo' ? getVimeoEmbedUrl(project.videoSrc) : null;
  const localVideoSrc =
    previewObjectUrl || (project?.videoType === 'local' ? project.videoSrc : '');

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: CINEMA_EASE }}
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-obsidian/[0.97]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.35, ease: CINEMA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-[1160px] px-4 py-8 sm:px-8 sm:py-12"
          >
            {/* Top Modal Bar */}
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-ivory/[0.08] pb-4">
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
                  {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(totalCount).padStart(2, '0')}
                </span>
                <span className="hidden text-ivory/20 sm:inline">·</span>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:inline">
                  {project.category}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="p-1.5 text-ivory/75 transition-colors hover:text-brass"
                >
                  <ArrowLeft className="h-4 w-4 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project"
                  className="p-1.5 text-ivory/75 transition-colors hover:text-brass"
                >
                  <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close video player"
                  className="ml-2 flex items-center gap-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory transition-colors hover:text-brass"
                >
                  <span className="hidden sm:inline">Close</span>
                  <X className="h-4 w-4 stroke-[1.5]" />
                </button>
              </div>
            </div>

            {/* Cinema Video Stage */}
            <div
              ref={playerContainerRef}
              className="relative aspect-video w-full overflow-hidden border border-ivory/[0.08] bg-black"
            >
              {/* Case 1: Local file (configured or instant preview) */}
              {localVideoSrc && !videoError ? (
                <div className="group relative h-full w-full bg-black">
                  <video
                    ref={videoRef}
                    src={localVideoSrc}
                    poster={project.thumbnail}
                    autoPlay={Boolean(previewObjectUrl)}
                    playsInline
                    onClick={togglePlay}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    onError={() => {
                      setIsPlaying(false);
                      setVideoError(true);
                    }}
                    onTimeUpdate={(e) =>
                      setCurrentTime(e.currentTarget.currentTime)
                    }
                    onLoadedMetadata={(e) =>
                      setDuration(e.currentTarget.duration)
                    }
                    className="h-full w-full cursor-pointer object-contain"
                  />

                  {/* Top badge when previewing temporary local file */}
                  {previewObjectUrl && (
                    <div className="absolute left-4 top-4 right-4 flex items-center justify-between gap-3">
                      <span className="truncate border border-brass/30 bg-obsidian/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-brass">
                        Local Preview · {previewFileName}
                      </span>
                      <button
                        type="button"
                        onClick={clearPreviewFile}
                        className="inline-flex shrink-0 items-center gap-1.5 border border-ivory/20 bg-obsidian/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory transition-colors hover:border-brass hover:text-brass"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Reset
                      </button>
                    </div>
                  )}

                  {/* Big centered play button while paused */}
                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label="Play video"
                      className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/15"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ivory/60 bg-obsidian/65 text-ivory transition-colors duration-300 hover:border-brass hover:text-brass">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </button>
                  )}

                  {/* Custom Minimal Cinema Control Bar */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-4 pb-4 pt-12 sm:px-6">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                        className="text-ivory transition-colors hover:text-brass"
                      >
                        {isPlaying ? (
                          <Pause className="h-4 w-4 fill-current" />
                        ) : (
                          <Play className="h-4 w-4 fill-current" />
                        )}
                      </button>

                      <span className="w-11 font-mono text-[10px] text-ivory/80">
                        {formatTimecode(currentTime)}
                      </span>

                      <input
                        type="range"
                        aria-label="Seek timeline"
                        min={0}
                        max={duration || 0}
                        step={0.1}
                        value={currentTime}
                        onChange={handleSeek}
                        className="cinema-range h-4 flex-1"
                      />

                      <span className="w-11 text-right font-mono text-[10px] text-muted">
                        {formatTimecode(duration)}
                      </span>

                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? 'Unmute' : 'Mute'}
                        className="text-ivory/85 transition-colors hover:text-brass"
                      >
                        {isMuted ? (
                          <VolumeX className="h-4 w-4" />
                        ) : (
                          <Volume2 className="h-4 w-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleFullscreen}
                        aria-label="Toggle fullscreen"
                        className="text-ivory/85 transition-colors hover:text-brass"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : youtubeUrl ? (
                /* Case 2: YouTube Embed */
                <iframe
                  src={youtubeUrl}
                  title={project.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : vimeoUrl ? (
                /* Case 3: Vimeo Embed */
                <iframe
                  src={vimeoUrl}
                  title={project.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                /* Case 4: Clearly Labelled Placeholder Film Slate */
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={project.thumbnailAlt}
                    className="absolute inset-0 h-full w-full scale-105 object-cover opacity-35 blur-[2px]"
                  />
                  <div className="absolute inset-0 bg-obsidian/70" />

                  <div className="relative z-10 flex max-w-xl flex-col items-center px-6 text-center">
                    <Film className="mb-4 h-5 w-5 stroke-[1.25] text-brass/80" />
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brass">
                      {videoError
                        ? 'Video Source Unavailable'
                        : 'Video Placeholder · No Link Attached Yet'}
                    </p>
                    <p className="mt-3 font-serif text-2xl font-light text-ivory sm:text-3xl">
                      {videoError
                        ? 'Unable to load this video file.'
                        : 'Ready for your film.'}
                    </p>
                    <p className="mt-3 font-sans text-xs font-light leading-[1.7] text-muted sm:text-sm">
                      {videoError ? (
                        <>
                          Check that{' '}
                          <code className="rounded bg-ivory/10 px-1.5 py-0.5 font-mono text-[11px] text-ivory">
                            {localVideoSrc}
                          </code>{' '}
                          exists in <code className="font-mono text-[11px] text-brass">public/videos/</code> or try previewing another local file below.
                        </>
                      ) : (
                        <>
                          Add a local MP4/WebM path, YouTube URL, or Vimeo link to{' '}
                          <code className="rounded bg-ivory/10 px-1.5 py-0.5 font-mono text-[11px] text-ivory">
                            {project.id}
                          </code>{' '}
                          in <code className="font-mono text-[11px] text-brass">src/data/portfolio.ts</code>.
                        </>
                      )}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-2.5 bg-ivory px-5 py-3 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-brass"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        <span>Preview a Local Video File</span>
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="video/*"
                        onChange={handleLocalPreviewFile}
                        className="hidden"
                      />
                    </div>
                    <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                      Test playback directly in your browser — file stays local on your device
                    </p>
                  </div>
                </div>
              )}

              {/* Subtle status badge for non-embed invalid config */}
              {!localVideoSrc && !youtubeUrl && !vimeoUrl && configuredPlayable && (
                <div className="sr-only">Video source could not be resolved.</div>
              )}
            </div>

            {/* Project Details Grid Below Player */}
            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-ivory/10 pt-7 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-brass">
                    Slot {project.index}
                  </span>
                  <span className="text-ivory/20">·</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    {project.aspectRatio}
                  </span>
                  <span className="text-ivory/20">·</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    {project.year}
                  </span>
                </div>

                <h2
                  id="lightbox-title"
                  className="mt-3 font-serif text-3xl font-light leading-[1.1] text-ivory sm:text-4xl"
                >
                  {project.title}
                </h2>

                <p className="mt-4 max-w-2xl font-sans text-sm font-light leading-[1.75] text-muted">
                  {project.shortDescription}
                </p>

                {project.details?.note && (
                  <p className="mt-4 border-l border-brass/40 pl-4 font-sans text-xs font-light italic leading-[1.7] text-ivory/75">
                    {project.details.note}
                  </p>
                )}
              </div>

              <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                {project.details && (
                  <dl className="grid grid-cols-1 gap-4 border-t border-ivory/10 pt-4 lg:border-t-0 lg:pt-0">
                    <div className="border-b border-ivory/10 pb-3">
                      <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-dim">
                        Role
                      </dt>
                      <dd className="mt-1 font-sans text-xs text-ivory/90">
                        {project.details.role}
                      </dd>
                    </div>
                    <div className="border-b border-ivory/10 pb-3">
                      <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-dim">
                        Format
                      </dt>
                      <dd className="mt-1 font-sans text-xs text-ivory/90">
                        {project.details.format}
                      </dd>
                    </div>
                    <div className="border-b border-ivory/10 pb-3">
                      <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-dim">
                        Tools
                      </dt>
                      <dd className="mt-1 font-sans text-xs text-ivory/90">
                        {project.details.tools}
                      </dd>
                    </div>
                  </dl>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">
                    Keys: ← / → Navigate · Esc Close
                  </span>
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="editorial-link font-sans text-[11px] uppercase tracking-[0.2em] text-brass"
                  >
                    Discuss a project
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
