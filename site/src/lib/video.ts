import { v } from './asset';
import type { VideoSource } from '@/components/sections/Hero';

/**
 * A video in public/videos/ in three encodings, best first: AV1 (Chrome, Edge, Firefox, newer iPhones), HEVC (Safari),
 * H.264 (anything else). Files are named `<name>-av1.mp4`, `<name>-hevc.mp4`, `<name>-h264.mp4`. Server-side only.
 */
export function videoSources(name: string): VideoSource[] {
  return [
    { src: v(`/videos/${name}-av1.mp4`)!, type: 'video/mp4; codecs="av01.0.08M.10"' },
    { src: v(`/videos/${name}-hevc.mp4`)!, type: 'video/mp4; codecs="hvc1.1.6.L120.90"' },
    { src: v(`/videos/${name}-h264.mp4`)!, type: 'video/mp4; codecs="avc1.64002A"' },
  ];
}

/** The 15-second silent loop cut from the client's Royal Aiburobhat film. */
export const aiburobhatTeaser = () => ({ sources: videoSources('aiburobhat-teaser'), poster: v('/images/aiburobhat-hero-poster.webp')! });

/** The 12-second silent loop of dish shots cut from the winter menu film (no shot repeats). */
export const winterTeaser = () => ({ sources: videoSources('winter-teaser'), poster: v('/images/winter-hero-poster.webp')! });
