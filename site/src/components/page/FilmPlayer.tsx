'use client';
import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/hooks';
import type { VideoSource } from '@/components/sections/Hero';

/** Sources best first (AV1, HEVC, H.264): the browser plays the first one it supports. */
type Props = { sources: VideoSource[]; poster: string; title: string; width?: number; height?: number };

/**
 * A wide film that plays on its own, silent, while at least half of it is on screen, and pauses when scrolled away
 * (browsers allow autoplay only when muted). "Watch with sound" starts it again from the beginning with sound and
 * native controls. Under reduced motion it waits for that button.
 */
export function FilmPlayer({ sources, poster, title, width = 1920, height = 804 }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);
  const soundRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        // With sound on, the guest is in charge: pause when scrolled away, but never restart on its own.
        if (e.isIntersecting) {
          if (!soundRef.current) el.play().catch(() => {});
        } else el.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const withSound = () => {
    const el = ref.current;
    if (!el) return;
    el.currentTime = 0;
    el.muted = false;
    soundRef.current = true;
    setSound(true);
    el.play().catch(() => {});
  };

  return (
    <figure className="pg-film">
      <video ref={ref} className="pg-film__video" poster={poster} muted={!sound} loop={!sound} playsInline preload="metadata" controls={sound} width={width} height={height} style={{ aspectRatio: `${width} / ${height}` }} aria-label={title}>
        {sources.map((s) => (
          <source key={s.src} src={s.src} type={s.type} />
        ))}
      </video>
      {!sound && (
        <button type="button" className="pg-film__sound" onClick={withSound}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" fill="currentColor" />
          </svg>
          Watch with sound
        </button>
      )}
    </figure>
  );
}
