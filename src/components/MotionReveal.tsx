import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const revealIfInOrAboveView = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 140) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (typeof IntersectionObserver === 'undefined' || revealIfInOrAboveView()) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 140) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '140px 0px 140px 0px' }
    );

    observer.observe(el);

    const onScrollOrResize = () => {
      if (revealIfInOrAboveView()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-soft ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
