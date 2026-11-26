import { useEffect, useState } from 'react';
import { ArrowUp, Compass, X } from 'lucide-react';
import type { Chapter } from '../types/gallery';

interface ChapterCompassProps {
  chapters: Chapter[];
  activeChapterId: string | null;
  visible: boolean;
  onJumpToChapter: (chapterId: string) => void;
}

export function ChapterCompass({
  chapters,
  activeChapterId,
  visible,
  onJumpToChapter,
}: ChapterCompassProps) {
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, Math.round((scrollTop / scrollable) * 100))));
      setShowTop(scrollTop > 380);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeChapter = chapters.find((c) => c.id === activeChapterId) ?? chapters[0];

  return (
    <>
      {/* Desktop Floating Right-Edge Chapter Compass Rail */}
      {visible && (
        <nav
          aria-label="Chapter compass"
          className="fixed right-3.5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
        >
          {chapters.map((ch) => {
            const isActive = ch.id === activeChapterId;
            const num = String(ch.number).padStart(2, '0');
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onJumpToChapter(ch.id)}
                aria-label={`Jump to chapter ${num}: ${ch.name}`}
                aria-current={isActive ? 'true' : undefined}
                className="group relative flex items-center py-0.5 pl-4 focus:outline-none"
              >
                <span className="pointer-events-none mr-2.5 translate-x-1 whitespace-nowrap rounded-full border border-hairline bg-elevated/95 px-2.5 py-1 text-[11px] text-ink opacity-0 shadow-sm backdrop-blur-md transition-all duration-300 ease-zen group-hover:translate-x-0 group-hover:opacity-100">
                  <span className="mr-1.5 font-mono text-[10px] text-bata">{num}</span>
                  {ch.name}
                </span>

                <span
                  className={`block rounded-full transition-all duration-300 ease-zen ${
                    isActive
                      ? 'h-2.5 w-2.5 bg-sambal ring-4 ring-sambal/20'
                      : 'h-1.5 w-1.5 bg-stone/35 group-hover:scale-125 group-hover:bg-pandan'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      )}

      {/* Mobile / Tablet Quick Chapter Floating Pill (bottom-left) */}
      {visible && (
        <div
          className={`fixed bottom-4 left-4 z-20 transition-all duration-500 ease-zen xl:hidden ${
            showTop
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-3 opacity-0'
          }`}
        >
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Jump to chapter"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-hairline bg-elevated/95 px-3.5 text-xs font-medium text-ink shadow-md backdrop-blur-md"
          >
            <Compass className="h-3.5 w-3.5 text-bata" />
            <span className="font-mono text-[11px] text-bata">
              Ch. {String(activeChapter?.number ?? 1).padStart(2, '0')}
            </span>
          </button>
        </div>
      )}

      {/* Mobile / Tablet Slide-Up Chapter Jump Sheet */}
      {mobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Jump to chapter"
          onClick={() => setMobileDrawerOpen(false)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm xl:hidden"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="safe-bottom w-full max-w-lg rounded-t-2xl border-t border-hairline bg-elevated px-5 pt-4 shadow-2xl animate-zen-in"
          >
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bata">
                  Katalog 01–10
                </p>
                <h2 className="font-serif text-xl font-medium text-ink">Jump to Chapter</h2>
              </div>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close chapter menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-stone"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="mt-3 max-h-[60vh] space-y-1 overflow-y-auto pb-2">
              {chapters.map((ch) => {
                const isActive = ch.id === activeChapterId;
                return (
                  <li key={ch.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileDrawerOpen(false);
                        onJumpToChapter(ch.id);
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-pandan/12 text-pandan'
                          : 'text-ink hover:bg-surface/70'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          <span className="mr-2 font-mono text-xs text-bata">
                            {String(ch.number).padStart(2, '0')}
                          </span>
                          {ch.name}
                        </p>
                        <p className="truncate font-serif text-xs italic text-stone">
                          {ch.malaySubtitle}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {/* Quiet Bottom-Right Scroll Progress Pill & Back-to-Top */}
      <div
        className={`fixed bottom-4 right-4 z-20 flex items-center gap-2 transition-all duration-500 ease-zen sm:bottom-5 sm:right-5 ${
          showTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <div className="hidden items-center gap-2 rounded-full border border-hairline bg-elevated/92 px-3 py-1.5 font-mono text-[11px] text-stone shadow-sm backdrop-blur-md sm:flex">
          <span>{scrollPct}%</span>
          <span className="h-1 w-12 overflow-hidden rounded-full bg-surface">
            <span
              className="block h-full rounded-full bg-pandan transition-all duration-150"
              style={{ width: `${scrollPct}%` }}
            />
          </span>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          title="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-elevated/95 text-ink shadow-md backdrop-blur-md transition-all duration-300 hover:border-pandan/45 hover:text-pandan sm:h-9 sm:w-9"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </>
  );
}
