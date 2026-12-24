import { useEffect, useRef, useState } from 'react';

type IntroPhase = 'loading' | 'camera' | 'flash' | 'reveal' | 'done';

const SESSION_KEY = 'vidhan-portfolio-stealth-cam-final-seen';
const CAMERA_IMG_SRC = '/images/sony-a7iv-dark.jpg';

const IMAGE_WAIT_TIMEOUT_MS = 1800;
const CAMERA_HOLD_MS = 560;
const FLASH_DURATION_MS = 260;
const REVEAL_DURATION_MS = 180;

function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false;

  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return false;
  }

  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

/**
 * 1-second low-key stealth camera + flash intro (played once per session):
 * - 'loading': pure #000000 while image decodes (flash is not mounted).
 * - 'camera' (560ms): dim, unbranded 3D camera with natural lens lid rim shine.
 * - 'flash'  (260ms): speedlight flash erupts cleanly from the flash window and decays.
 * - 'reveal' (180ms): darkness dissolves directly into the homepage.
 * - 'done': unmounts completely.
 */
export function CameraFlashIntro() {
  const [phase, setPhase] = useState<IntroPhase>(() =>
    shouldPlayIntro() ? 'loading' : 'done'
  );
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (phase !== 'loading') return;

    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      const raf = window.requestAnimationFrame(() => setPhase('camera'));
      return () => window.cancelAnimationFrame(raf);
    }

    const fallback = window.setTimeout(() => {
      setPhase('reveal');
    }, IMAGE_WAIT_TIMEOUT_MS);

    return () => window.clearTimeout(fallback);
  }, [phase]);

  useEffect(() => {
    if (phase === 'camera') {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage restrictions
      }
      const t = window.setTimeout(() => setPhase('flash'), CAMERA_HOLD_MS);
      return () => window.clearTimeout(t);
    }

    if (phase === 'flash') {
      const t = window.setTimeout(() => setPhase('reveal'), FLASH_DURATION_MS);
      return () => window.clearTimeout(t);
    }

    if (phase === 'reveal') {
      const t = window.setTimeout(() => setPhase('done'), REVEAL_DURATION_MS);
      return () => window.clearTimeout(t);
    }
  }, [phase]);

  if (phase === 'done') return null;

  const showCameraFrame = phase === 'camera' || phase === 'flash';
  const showFlash = phase === 'flash';

  return (
    <div
      className={`camera-flash-intro camera-phase-${phase}`}
      aria-hidden="true"
    >
      {/* Pure black backdrop holding steady until 'reveal' */}
      <div className="camera-flash-blackout" />

      {/* Low-key unbranded 3D camera silhouette */}
      {(phase === 'loading' || showCameraFrame) && (
        <div className="camera-a7iv-stage">
          <div className="camera-a7iv-frame">
            <img
              ref={imgRef}
              src={CAMERA_IMG_SRC}
              alt=""
              loading="eager"
              decoding="sync"
              onLoad={() => {
                if (phase === 'loading') {
                  window.requestAnimationFrame(() => setPhase('camera'));
                }
              }}
              onError={() => {
                if (phase === 'loading') setPhase('reveal');
              }}
              className="camera-a7iv-img"
            />

            {/* Speedlight Fresnel origin bloom — mounted ONLY during 'flash' */}
            {showFlash && <div className="camera-a7iv-origin-flash" />}
          </div>
        </div>
      )}

      {/* Full-viewport strobe illumination — mounted ONLY during 'flash' */}
      {showFlash && <div className="camera-flash-strobe" />}
    </div>
  );
}
