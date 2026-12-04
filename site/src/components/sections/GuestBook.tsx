'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Review } from '@/lib/content';
import { cx } from '@/lib/utils';
import { TextLink } from '@/components/ui/TextLink';
import { AlponaCorner } from '@/components/ui/Alpona';

const AUTOPLAY_MS = 5000;
/** Longer quotes are shortened on the card, with a "Read more" button for the full text. */
const LONG_QUOTE = 190;

/**
 * §9.12 — guest-book slider. Real reviews only, quoted exactly, each with its source link.
 * Three cards on desktop, two on tablet, one on phones. Moves one card every 5s and loops; waits while the reader hovers,
 * touches, focuses or has opened a long review, while it is off screen, and never starts by itself under reduced motion.
 */
export function GuestBook({ reviews }: { reviews: Review[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [stops, setStops] = useState(reviews.length);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const [inView, setInView] = useState(false);
  const [open, setOpen] = useState<number[]>([]);

  // Current card and number of stops, from the real layout.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const on = () => {
      const card = track.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || '0');
      const max = track.scrollWidth - track.clientWidth;
      const last = Math.max(0, Math.ceil((max - 8) / step));
      setStops(last + 1);
      setActive(track.scrollLeft >= max - 4 ? last : Math.min(last, Math.round(track.scrollLeft / step)));
    };
    on();
    track.addEventListener('scroll', on, { passive: true });
    const ro = new ResizeObserver(on);
    ro.observe(track);
    return () => {
      track.removeEventListener('scroll', on);
      ro.disconnect();
    };
  }, [reviews.length]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
    const el = wrapRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const scrollToCard = useCallback((i: number) => {
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (!track || !card) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: card.offsetLeft - (track.children[0] as HTMLElement).offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  }, []);

  // Restarts on every change of card, so a manual move always gets a full five seconds.
  const running = playing && inView && !hovered && !focused && !touched && open.length === 0 && stops > 1;
  useEffect(() => {
    if (!running) return undefined;
    const t = window.setInterval(() => {
      if (!document.hidden) scrollToCard(active >= stops - 1 ? 0 : active + 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(t);
  }, [running, active, stops, scrollToCard]);

  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  const go = (d: 1 | -1) => scrollToCard((active + d + stops) % stops);

  if (!reviews.length) return null;

  return (
    <div
      ref={wrapRef}
      className="bk-guestbook-wrap"
      role="region"
      aria-roledescription="carousel"
      aria-label="Guest reviews"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onTouchStart={() => setTouched(true)}
      onTouchEnd={() => setTouched(false)}
      onTouchCancel={() => setTouched(false)}
      onFocus={(e) => setFocused((e.target as HTMLElement).matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
      <div ref={trackRef} className="bk-guestbook" role="list" tabIndex={0} aria-label="Reviews">
        {reviews.map((r, i) => {
          const long = r.quote.length > LONG_QUOTE;
          const isOpen = open.includes(i);
          return (
            <figure key={i} className="bk-guest" role="listitem">
              <AlponaCorner className="bk-guest__ornament" />
              <span className="bk-guest__mark" aria-hidden="true">“</span>
              {typeof r.rating === 'number' && (
                <p className="bk-guest__stars" role="img" aria-label={`Rated ${r.rating} out of 5`}>
                  {Array.from({ length: 5 }, (_, s) => (
                    <span key={s} className={cx('bk-guest__star', s < Math.round(r.rating!) && 'is-on')} aria-hidden="true">★</span>
                  ))}
                </p>
              )}
              <blockquote className="bk-guest__quote">
                <p id={`guest-quote-${i}`} className={cx('bk-guest__text', long && !isOpen && 'is-clamped')}>{r.quote}</p>
                {long && (
                  <button type="button" className="bk-guest__more" aria-expanded={isOpen} aria-controls={`guest-quote-${i}`} onClick={() => toggle(i)}>
                    {isOpen ? 'Read less' : 'Read more'}
                  </button>
                )}
              </blockquote>
              <figcaption className="bk-guest__foot">
                <span className="bk-guest__avatar" aria-hidden="true">{r.name.trim().charAt(0)}</span>
                <span className="bk-guest__who">
                  <span className="bk-guest__name">{r.name}</span>
                  {r.date && <span className="bk-guest__date">{r.date}</span>}
                </span>
                {r.href && (
                  <TextLink className="bk-guest__source" href={r.href} target="_blank" rel="noopener">
                    {r.source || 'Google review'}
                  </TextLink>
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {stops > 1 && (
        <div className="bk-guestbook__nav">
          <button type="button" className="bk-guestbook__arrow" aria-label="Previous review" onClick={() => go(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <div className="bk-guestbook__dots">
            {Array.from({ length: stops }, (_, i) => (
              <button key={i} type="button" className={cx('bk-guestbook__dot', i === active && 'is-active')} aria-label={`Show review ${i + 1}`} aria-current={i === active ? 'true' : undefined} onClick={() => scrollToCard(i)} />
            ))}
          </div>
          <span className="bk-guestbook__count" aria-hidden="true">{active + 1} / {stops}</span>
          <button type="button" className="bk-guestbook__arrow" aria-label="Next review" onClick={() => go(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
          <button type="button" className="bk-guestbook__arrow" aria-label={playing ? 'Pause the slider' : 'Play the slider'} onClick={() => setPlaying((p) => !p)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={playing ? 'M9 6v12M15 6v12' : 'M8 5l11 7-11 7z'} /></svg>
          </button>
        </div>
      )}
    </div>
  );
}
