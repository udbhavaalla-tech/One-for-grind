'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const ideas = [
  { label: 'Curiosity', symbol: '?', href: '/learn', page: 0, x: '4%', y: '8%' },
  { label: 'Ask why', symbol: '↗', href: '/learn', page: 0, x: '67%', y: '18%' },
  { label: 'Small steps', symbol: '+', href: '/build', page: 1, x: '0%', y: '30%' },
  { label: 'Ship a draft', symbol: '✦', href: '/build', page: 1, x: '70%', y: '8%' },
  { label: 'Keep going', symbol: '↗', href: '/earn', page: 2, x: '5%', y: '52%' },
  { label: 'Find leverage', symbol: '$', href: '/earn', page: 2, x: '71%', y: '38%' },
  { label: 'Make it real', symbol: '✦', href: '/resources', page: 3, x: '1%', y: '68%' },
  { label: 'Read deeply', symbol: '+', href: '/resources', page: 3, x: '67%', y: '55%' },
  { label: 'Try again', symbol: '↻', href: '/build', page: 4, x: '7%', y: '17%' },
  { label: 'Test the idea', symbol: '✓', href: '/build', page: 4, x: '73%', y: '70%' },
  { label: 'Stay useful', symbol: '✦', href: '/learn', page: 5, x: '0%', y: '42%' },
  { label: 'Learn daily', symbol: '∞', href: '/learn', page: 5, x: '69%', y: '25%' },
  { label: 'Build trust', symbol: '◆', href: '/earn', page: 6, x: '5%', y: '76%' },
  { label: 'Share early', symbol: '↗', href: '/earn', page: 6, x: '70%', y: '62%' },
  { label: 'One more step', symbol: '+', href: '/build', page: 7, x: '2%', y: '14%' },
  { label: 'Make progress', symbol: '✓', href: '/build', page: 7, x: '72%', y: '44%' },
  { label: 'Think forward', symbol: '→', href: '/resources', page: 8, x: '4%', y: '58%' },
  { label: 'Keep creating', symbol: '✦', href: '/resources', page: 8, x: '68%', y: '78%' },
  { label: 'Start now', symbol: '!', href: '/learn', page: 9, x: '3%', y: '28%' },
  { label: 'Make it real', symbol: '↗', href: '/build', page: 9, x: '70%', y: '12%' },
];
const pageCount = 10;
const codeLines = [
  'const idea = await learn({',
  '  curiosity: true,',
  '  consistency: "daily",',
  '});',
  '',
  'const project = build(idea);',
  'export default project;',
];

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function easeInOut(value: number) {
  const progress = clamp(value);
  return progress * progress * (3 - 2 * progress);
}

export default function ScrollPortfolio() {
  const bookSceneRef = useRef<HTMLElement>(null);
  const laptopSceneRef = useRef<HTMLElement>(null);
  const [bookProgress, setBookProgress] = useState(0);
  const [laptopProgress, setLaptopProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setReducedMotion(motionQuery.matches);
    updateMotionPreference();
    motionQuery.addEventListener('change', updateMotionPreference);

    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      if (motionQuery.matches) {
        setBookProgress(1);
        setLaptopProgress(1);
        return;
      }

      const progressFor = (element: HTMLElement | null) => {
        if (!element) return 0;
        const { top, height } = element.getBoundingClientRect();
        return clamp((window.innerHeight * 0.78 - top) / (height - window.innerHeight * 0.35));
      };

      setBookProgress(progressFor(bookSceneRef.current));
      setLaptopProgress(progressFor(laptopSceneRef.current));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      motionQuery.removeEventListener('change', updateMotionPreference);
    };
  }, []);

  const easedBookProgress = reducedMotion ? 1 : easeInOut(bookProgress);
  const bookAngle = easedBookProgress * 180;
  const laptopOpenProgress = reducedMotion ? 1 : easeInOut(clamp(laptopProgress / 0.58));
  const typingProgress = reducedMotion ? 1 : easeInOut(clamp((laptopProgress - 0.28) / 0.72));
  const visibleLines = reducedMotion
    ? codeLines.length
    : Math.ceil(typingProgress * codeLines.length);

  return (
    <section aria-labelledby="portfolio-title" className="border-y border-border bg-surface/20">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-28">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-primary">Scroll portfolio</p>
          <h2 id="portfolio-title" className="text-3xl font-bold tracking-tight sm:text-5xl">
            Ideas become real when you keep showing up.
          </h2>
          <p className="mt-5 text-muted leading-relaxed">
            Scroll through the learning loop: open a new idea, turn it into a build, and leave with something
            you can share.
          </p>
        </div>

        <article ref={bookSceneRef} className="scroll-story grid min-h-[145vh] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="scroll-story__copy self-start pt-10 lg:sticky lg:top-28">
            <span className="font-mono text-sm text-secondary">01 / OPEN THE BOOK</span>
            <h3 className="mt-4 text-3xl font-bold">Collect sparks before you chase answers.</h3>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              Every project starts as a loose thought. Let curiosity lead, gather context, and give the next
              page room to change your mind.
            </p>
          </div>

          <div className="scroll-story__visual flex min-h-[90vh] items-center justify-center lg:sticky lg:top-20">
            <div className="book-stage" aria-label="An open book with floating ideas">
              <div className="book-shadow" />
              <div
                className="book"
                style={{ '--book-angle': `${bookAngle}deg`, '--book-progress': easedBookProgress } as React.CSSProperties}
              >
                <div className="book__cover book__cover--back" />
                <div className="book__pages">
                  <div className="book__page book__page--left">
                    <span className="book__eyebrow">FIELD NOTES / 01</span>
                    <strong>Start before you feel ready.</strong>
                    <span>One useful question</span>
                    <span>is better than ten</span>
                    <span>perfect plans.</span>
                    <span className="book__rule" />
                    <span className="book__scribble">learn → try → repeat</span>
                  </div>
                  <div className="book__page book__page--right">
                    <span className="book__eyebrow">TODAY&apos;S REMINDER</span>
                    <strong>Progress is a practice.</strong>
                    <span>Build the tiny version.</span>
                    <span>Share what you discover.</span>
                    <span>Come back tomorrow.</span>
                    <span className="book__rule" />
                    <span className="book__scribble">note: ship the draft</span>
                  </div>
                  {Array.from({ length: pageCount }, (_, page) => (
                    <div
                      key={page}
                      className="book__turning-page"
                      style={(() => {
                        const pageTurnProgress = clamp((easedBookProgress - page * 0.1) / 0.12);
                        return {
                          '--page-angle': `${pageTurnProgress * 180}deg`,
                          '--page-depth': `${page * 0.018}rem`,
                          '--page-progress': pageTurnProgress,
                          '--page-index': page,
                        } as React.CSSProperties;
                      })()}
                    />
                  ))}
                </div>
                <div className="book__cover book__cover--front" />
              </div>
              {ideas.map((idea, index) => {
                const pageProgress = (easedBookProgress - idea.page * 0.1) / 0.1;
                const staggeredProgress = pageProgress - (index % 2) * 0.16;
                const ideaProgress = clamp(staggeredProgress / 0.18) * clamp((1 - staggeredProgress) / 0.18);
                return (
                <Link
                  key={`${idea.label}-${idea.page}`}
                  href={idea.href}
                  className="idea"
                  style={{
                    '--idea-progress': ideaProgress,
                    '--idea-x': idea.x,
                    '--idea-y': idea.y,
                  } as React.CSSProperties}
                  aria-label={`${idea.label}: explore ${idea.label.toLowerCase()} resources`}
                  aria-hidden={ideaProgress < 0.05}
                  tabIndex={ideaProgress < 0.05 ? -1 : 0}
                >
                  <b>{idea.symbol}</b>
                  {idea.label}
                </Link>
                );
              })}
            </div>
          </div>
        </article>

        <article ref={laptopSceneRef} className="scroll-story grid min-h-[145vh] gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="scroll-story__visual order-2 flex min-h-[90vh] items-center justify-center lg:order-1 lg:sticky lg:top-20">
            <div className="laptop-stage" aria-label="A desktop PC revealing code and project metrics as it powers on">
              <div className="pc" style={{ '--pc-power': laptopOpenProgress } as React.CSSProperties}>
                <div className="pc__monitor">
                  <div className="pc__screen">
                    <div className="laptop__camera" />
                    <div className="laptop__workspace" aria-live="polite">
                      <div className="laptop__code">
                        <span className="laptop__prompt">&gt; one-for-grind /build</span>
                        {codeLines.map((line, index) => (
                          <span
                            key={`${line}-${index}`}
                            className={`laptop__line ${index < visibleLines ? 'laptop__line--visible' : ''}`}
                          >
                            <i>{String(index + 1).padStart(2, '0')}</i>
                            {line || '\u00a0'}
                          </span>
                        ))}
                        <span className="laptop__cursor" style={{ opacity: typingProgress }} />
                      </div>
                      <div className="laptop__chart" aria-label="Project progress chart">
                          <span className="laptop__chart-label">BUILD / 72%</span>
                          <div className="laptop__chart-grid">
                            {[32, 46, 40, 65, 58, 82, 76].map((height, index) => (
                              <span key={index} style={{ height: `${height}%`, opacity: index < visibleLines ? 1 : 0.25 }} />
                            ))}
                          </div>
                          <span className="laptop__chart-axis">M&nbsp;&nbsp; T&nbsp;&nbsp; W&nbsp;&nbsp; T&nbsp;&nbsp; F&nbsp;&nbsp; S&nbsp;&nbsp; S</span>
                        </div>
                    </div>
                  </div>
                  <div className="pc__power-light" />
                </div>
                <div className="pc__stand" />
                <div className="pc__desk">
                  <div className="pc__keyboard" />
                  <div className="pc__mouse" />
                </div>
                <div className="pc__tower">
                  <div className="pc__tower-light" />
                  <div className="pc__tower-vent" />
                </div>
              </div>
            </div>
          </div>

          <div className="scroll-story__copy order-1 self-start pt-10 lg:order-2 lg:sticky lg:top-28">
            <span className="font-mono text-sm text-primary">02 / START BUILDING</span>
            <h3 className="mt-4 text-3xl font-bold">Turn the blank screen into proof.</h3>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              The first line is rarely perfect. Keep scrolling, keep shipping, and watch a small experiment
              become a working project one deliberate step at a time.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
