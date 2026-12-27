import { useEffect, useState, type RefObject } from 'react';
import type { TocHeading } from '../AccessControl/Domain/models.ts';
import { useI18n } from '../i18n/I18nContext.tsx';

export function useReadingProgress(
  articleRef: RefObject<HTMLElement | null>,
  headings: readonly TocHeading[],
  resetKey: string
): { progress: number; activeHeadingId: string | null } {
  const [progress, setProgress] = useState(0);
  const [activeHeadingId, setActiveHeadingId] = useState<string | null>(
    headings[0]?.id ?? null
  );

  useEffect(() => {
    setProgress(0);
    setActiveHeadingId(headings[0]?.id ?? null);
    window.scrollTo({ top: 0, behavior: 'auto' });

    let rafId = 0;

    const measure = () => {
      const el = articleRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const articleTop = window.scrollY + rect.top;
      const articleHeight = el.scrollHeight;
      const viewportHeight = window.innerHeight;
      const scrollable = Math.max(0, articleHeight + articleTop - viewportHeight);

      if (scrollable <= 8) {
        setProgress(100);
      } else {
        const pct = Math.round(Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)));
        setProgress(pct);
      }

      if (headings.length > 0) {
        const offset = window.scrollY + 140;
        let current = headings[0].id;
        for (const h of headings) {
          const node = document.getElementById(h.id);
          if (node) {
            const top = window.scrollY + node.getBoundingClientRect().top;
            if (top <= offset) {
              current = h.id;
            }
          }
        }
        setActiveHeadingId(current);
      }
    };

    const scheduleMeasure = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    // Initial measurement after layout settles
    scheduleMeasure();
    const timer = window.setTimeout(scheduleMeasure, 120);

    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleMeasure) : null;
    if (observer && articleRef.current) {
      observer.observe(articleRef.current);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      observer?.disconnect();
    };
  }, [articleRef, headings, resetKey]);

  return { progress, activeHeadingId };
}

export function ReadingProgressBar({ progress }: { progress: number }) {
  const { t } = useI18n();
  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <div
      className="reading-progress-track"
      role="progressbar"
      aria-label={t.readingProgressLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
    >
      <div
        className="reading-progress-fill"
        style={{ transform: `scaleX(${clamped / 100})` }}
      />
    </div>
  );
}
