"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Drives a horizontally scrolling track (native scroll + snap) from prev/next buttons.
 * Reports the 1-based index of the first visible item and the item count.
 */
export function useCarousel<T extends HTMLElement>() {
  const trackRef = useRef<T>(null);
  const [state, setState] = useState({ index: 1, count: 0, canPrev: false, canNext: false });

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const items = Array.from(track.children) as HTMLElement[];
    const left = track.scrollLeft;
    const first = items.findIndex((el) => el.offsetLeft - track.offsetLeft + el.offsetWidth / 2 > left);
    setState({
      index: Math.max(1, first + 1),
      count: items.length,
      canPrev: left > 4,
      canNext: left + track.clientWidth < track.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    measure();
    track.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      track.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const step = useCallback((dir: 1 | -1) => {
    const track = trackRef.current;
    const item = track?.children[0] as HTMLElement | undefined;
    if (!track || !item) return;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    track.scrollBy({ left: dir * (item.offsetWidth + gap), behavior: "smooth" });
  }, []);

  return {
    trackRef,
    ...state,
    prev: () => step(-1),
    next: () => step(1),
  };
}
