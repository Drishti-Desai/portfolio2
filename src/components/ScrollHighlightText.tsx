import { useRef } from 'react';
import { useScrollHighlight } from '../hooks/useScrollHighlight';

interface ScrollHighlightTextProps {
  text: string;
  className?: string;
}

export default function ScrollHighlightText({ text, className = '' }: ScrollHighlightTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const progress = useScrollHighlight(ref);

  const words = text.split(' ');
  const totalWords = words.length;

  return (
    <p ref={ref} className={`leading-relaxed ${className}`}>
      {words.map((word, i) => {
        const wordProgress = i / totalWords;
        const isHighlighted = wordProgress < progress;
        const isTransitioning = Math.abs(wordProgress - progress) < 0.05;

        return (
          <span
            key={i}
            className="transition-all duration-300 ease-out"
            style={{
              color: isHighlighted
                ? '#f5f5f5'
                : isTransitioning
                ? '#888'
                : '#404040',
              textShadow: isHighlighted ? '0 0 20px rgba(139, 92, 246, 0.15)' : 'none',
            }}
          >
            {word}{' '}
          </span>
        );
      })}
    </p>
  );
}
