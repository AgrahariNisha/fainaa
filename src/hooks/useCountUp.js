import { useEffect, useRef, useState } from "react";

export function useCountUp(end, { duration = 3200, start = 0, enabled = false } = {}) {
  const [value, setValue] = useState(start);
  const frameRef = useRef(null);
  const hasRunRef = useRef(false);

  useEffect(() => {
    if (!enabled || end == null) {
      if (!enabled && !hasRunRef.current) setValue(start);
      return;
    }

    hasRunRef.current = true;
    setValue(start);
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(start + (end - start) * eased));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [end, duration, start, enabled]);

  return value;
}

/** Fires once when user scrolls the element into view. */
export function useInViewOnce({ threshold = 0.5, rootMargin = "0px 0px -12% 0px" } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const triggeredRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= threshold && !triggeredRef.current) {
          triggeredRef.current = true;
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: [0, threshold, 0.75, 1], rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, inView];
}
