import { useEffect, useRef, useState } from 'react';

const plain = (n) => n;

/**
 * Reproduces the reference's `countUp`: an ease-out-cubic rAF tween from 0 to `to`,
 * triggered once the element scrolls into view, formatted as `format(Math.round(value)) + suffix`.
 * `format` lets callers show e.g. a rupee amount while it counts.
 */
export function useCountUp(to, suffix = '', duration = 1200, format = plain) {
  const ref = useRef(null);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Always start at the FINAL value, so the right number shows even if the animation
  // never runs (no IntersectionObserver, hidden tab, reduced motion, no JS timers).
  // The tween below only replays 0 -> final once the element scrolls into view.
  const [value, setValue] = useState(`${format(to)}${suffix}`);
  const formatRef = useRef(format);
  formatRef.current = format;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduced) {
      setValue(`${formatRef.current(to)}${suffix}`);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setValue(`${formatRef.current(to)}${suffix}`);
      return;
    }

    let frame = 0;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let start = null;
        setValue(`${formatRef.current(0)}${suffix}`);
        const step = (t) => {
          if (start === null) start = t;
          const p = Math.min((t - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(`${formatRef.current(Math.round(to * eased))}${suffix}`);
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      // Leave the final number on screen if the effect re-runs or is cut short.
      setValue(`${formatRef.current(to)}${suffix}`);
    };
  }, [to, suffix, duration, reduced]);

  return { ref, value };
}
