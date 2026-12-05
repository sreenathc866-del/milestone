import { useEffect, useRef, useState } from 'react';
import { PATHWAY_STEPS } from '../data/siteData';

export default function MilestonePathway() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full overflow-x-auto pb-2">
      <div className="flex min-w-[680px] items-end justify-between gap-2.5 sm:gap-3">
        {PATHWAY_STEPS.map((step, index) => {
          const heightPx = 110 + index * 11;
          return (
            <div
              key={step.label}
              className="flex flex-1 flex-col items-center justify-end"
              style={{ height: '236px' }}
            >
              <div
                className="flex w-full items-center justify-center rounded-full px-1.5 py-4 transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-lg"
                style={{
                  height: inView ? `${heightPx}px` : '44px',
                  opacity: inView ? 1 : 0.25,
                  transitionDelay: `${index * 45}ms`,
                  backgroundColor: step.color,
                }}
              >
                <span
                  className="text-[11px] font-bold tracking-wider text-white uppercase whitespace-nowrap"
                  style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                >
                  {step.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
