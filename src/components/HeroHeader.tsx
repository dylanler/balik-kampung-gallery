import {
  CloudRain,
  HelpCircle,
  Moon,
  Play,
  Shuffle,
  Sun,
  VolumeX,
} from 'lucide-react';
import type { ThemeMode } from '../types/gallery';

interface HeroHeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onSurpriseMe: () => void;
  onStartSlideshow: () => void;
  onOpenKeyboardGuide: () => void;
  totalCount: number;
  favoriteCount: number;
}

export function HeroHeader({
  theme,
  onToggleTheme,
  audioEnabled,
  onToggleAudio,
  onSurpriseMe,
  onStartSlideshow,
  onOpenKeyboardGuide,
  totalCount,
  favoriteCount,
}: HeroHeaderProps) {
  return (
    <header className="relative overflow-x-clip border-b border-hairline">
      {/* 90s Malaysian Kopitiam / Peranakan Mosaic Micro-Tile Accent Strip */}
      <div className="kopitiam-mosaic-strip" aria-hidden="true" />

      {/* Subtle warm radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-65"
        style={{
          background:
            theme === 'pagi'
              ? 'radial-gradient(58% 100% at 50% 0%, rgba(30,91,58,0.08) 0%, rgba(176,137,72,0.06) 44%, transparent 100%)'
              : 'radial-gradient(58% 100% at 50% 0%, rgba(227,138,91,0.10) 0%, rgba(107,168,132,0.05) 48%, transparent 100%)',
        }}
      />

      {/* Top Navigation & Controls Strip */}
      <div className="relative mx-auto flex max-w-[1600px] items-center justify-between gap-2 px-3.5 py-3.5 sm:px-8 sm:py-4">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2.5 text-ink transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brass/35 bg-elevated shadow-sm">
            <svg width="16" height="16" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <path d="M12 48C17 26 31 14 52 12C48 34 36 49 12 48Z" fill="rgb(var(--accent-pandan))" />
              <path
                d="M12 48C24 38 36 27 52 12"
                stroke="rgb(var(--bg-elevated))"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="46" cy="45" r="7" fill="rgb(var(--accent-sambal))" />
            </svg>
          </span>
          <div className="min-w-0">
            <span className="block truncate font-mono text-[10px] uppercase tracking-[0.18em] text-stone sm:text-[11px]">
              Katalog #001–#{String(totalCount).padStart(3, '0')}
            </span>
            {favoriteCount > 0 && (
              <span className="hidden font-mono text-[10px] text-sambal sm:block">
                {favoriteCount} saved memory{favoriteCount === 1 ? '' : 'ies'}
              </span>
            )}
          </div>
        </a>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleAudio}
            aria-pressed={audioEnabled}
            title="Toggle ambient tropical rain & dusk soundscape (S)"
            className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition-all duration-300 ease-zen sm:h-8 sm:px-3 ${
              audioEnabled
                ? 'border-pandan/45 bg-pandan/15 text-pandan'
                : 'border-hairline bg-elevated/80 text-stone hover:border-pandan/35 hover:text-ink'
            }`}
          >
            {audioEnabled ? (
              <>
                <CloudRain className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Rain &amp; Dusk</span>
                <span className="ml-0.5 flex items-end gap-[2px]" aria-hidden="true">
                  <span
                    className="h-2.5 w-[2px] rounded-full bg-current"
                    style={{ animation: 'gentleWave 1.1s ease-in-out infinite' }}
                  />
                  <span
                    className="h-3 w-[2px] rounded-full bg-current"
                    style={{ animation: 'gentleWave 0.9s ease-in-out 0.25s infinite' }}
                  />
                  <span
                    className="h-2 w-[2px] rounded-full bg-current"
                    style={{ animation: 'gentleWave 1.25s ease-in-out 0.45s infinite' }}
                  />
                </span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Rain &amp; Dusk</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onSurpriseMe}
            title="Open a random Malaysian memory"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline bg-elevated/80 px-2.5 text-xs font-medium text-stone transition-all duration-300 ease-zen hover:border-sambal/45 hover:text-ink sm:h-8 sm:px-3"
          >
            <Shuffle className="h-3.5 w-3.5 text-sambal" />
            <span className="hidden md:inline">Surprise</span>
          </button>

          <button
            type="button"
            onClick={onStartSlideshow}
            title="Start serene 8-second Zen slideshow"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-pandan/35 bg-pandan/12 px-2.5 text-xs font-medium text-pandan transition-all duration-300 ease-zen hover:bg-pandan hover:text-ground sm:h-8 sm:px-3"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span className="hidden lg:inline">Zen Slideshow</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={
              theme === 'pagi'
                ? 'Switch to Malam (90s Mamak & Neon Taman Night)'
                : 'Switch to Pagi (90s Kopitiam & Buku Latihan Day)'
            }
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline bg-elevated/80 px-2.5 text-xs font-medium text-stone transition-all duration-300 ease-zen hover:border-brass/50 hover:text-ink sm:h-8 sm:px-3"
          >
            {theme === 'pagi' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-sambal" />
                <span className="text-[11px] sm:text-xs">Pagi</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-brass" />
                <span className="text-[11px] sm:text-xs">Malam</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenKeyboardGuide}
            title="Keyboard shortcuts (?)"
            aria-label="Keyboard shortcuts"
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-hairline bg-elevated/80 text-stone transition-all duration-300 ease-zen hover:border-bata/45 hover:text-ink sm:inline-flex"
          >
            <HelpCircle className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Vintage 90s Malaysian Archival Exhibition Ticket Centerpiece */}
      <div className="relative mx-auto max-w-3xl px-4 pb-10 pt-6 text-center sm:px-6 sm:pb-14 sm:pt-10">
        {/* Vintage Exhibition Ticket Badge */}
        <div className="ticket-stamp mx-auto inline-flex flex-wrap items-center justify-center gap-2 rounded-sm px-3.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-pandan" aria-hidden="true" />
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-bata sm:text-[11px]">
            Pameran Memori · Edisi 90-an
          </span>
          <span className="hidden h-3 w-px bg-hairline sm:inline-block" aria-hidden="true" />
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-brass sm:inline">
            No. 001–100
          </span>
        </div>

        <h1 className="mt-4 font-serif text-5xl font-medium tracking-[-0.018em] text-ink sm:text-6xl md:text-[72px] md:leading-[1.03]">
          Balik Kampung
        </h1>

        <p className="mt-3 font-serif text-lg italic leading-relaxed text-stone sm:text-2xl">
          100 Everyday Malaysian Memories · Rendered in 100 Distinct JavaScript Brush Styles
        </p>

        <p className="mx-auto mt-4 max-w-xl text-[13px] leading-relaxed text-stone/90 sm:text-sm">
          A quiet retrospective of growing up in 1990s–2000s Malaysia—peeling banana-leaf nasi lemak
          at dawn, slipper goalposts on taman lanes, Tamiya tracks, and monsoon rain on zinc roofs.
          Tap any print to inspect its brushstrokes, repaint it live in WebGL, or read its JavaScript
          source.
        </p>

        {/* Archival Catalog Metadata Strip + Buku Latihan Ruled Divider */}
        <div className="mx-auto mt-7 max-w-md space-y-2.5">
          <div className="buku-divider" aria-hidden="true" />
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-stone/75">
            <span className="text-pandan">10 Chapters</span>
            <span aria-hidden="true">·</span>
            <span className="text-bata">5 × 20 Tapestry</span>
            <span aria-hidden="true">·</span>
            <span className="text-sambal">100 p5.brush Programs</span>
          </div>
        </div>
      </div>
    </header>
  );
}
