import { useEffect, useState, useRef, RefObject } from 'react';

export function useScrollHighlight(ref: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementTop = rect.top;
      // Start highlighting when element enters viewport, complete when it's centered
      const startPoint = windowHeight * 0.85;
      const endPoint = windowHeight * 0.3;

      if (elementTop > startPoint) {
        setProgress(0);
      } else if (elementTop < endPoint) {
        setProgress(1);
      } else {
        const p = (startPoint - elementTop) / (startPoint - endPoint);
        setProgress(Math.max(0, Math.min(1, p)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [ref]);

  return progress;
}

export function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}
