import { useState } from 'react';
import {
  BookOpen,
  Columns2,
  Grid2X2,
  Grid3X3,
  Heart,
  Layers,
  LayoutGrid,
  Search,
  SlidersHorizontal,
  Square,
  X,
} from 'lucide-react';
import type { Chapter, GridDensity, LayoutMode, MobileDensity } from '../types/gallery';
import { MOOD_OPTIONS, TIME_OF_DAY_OPTIONS } from '../data/galleryData';

interface FilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  selectedChapter: string;
  onChapterChange: (chapterId: string) => void;
  selectedStyleFamily: string;
  onStyleFamilyChange: (family: string) => void;
  selectedTimeOfDay: string;
  onTimeOfDayChange: (time: string) => void;
  selectedMood: string;
  onMoodChange: (mood: string) => void;
  favoritesOnly: boolean;
  onFavoritesOnlyChange: (val: boolean) => void;
  favoriteCount: number;
  layoutMode: LayoutMode;
  onLayoutModeChange: (mode: LayoutMode) => void;
  density: GridDensity;
  onDensityChange: (density: GridDensity) => void;
  mobileDensity: MobileDensity;
  onMobileDensityChange: (density: MobileDensity) => void;
  showPlacards: boolean;
  onShowPlacardsChange: (val: boolean) => void;
  chapters: Chapter[];
  styleFamilies: string[];
  filteredCount: number;
  totalCount: number;
  onClearAll: () => void;
  searchInputRef: React.RefObject<HTMLInputElement>;
}

export function FilterBar({
  search,
  onSearchChange,
  selectedChapter,
  onChapterChange,
  selectedStyleFamily,
  onStyleFamilyChange,
  selectedTimeOfDay,
  onTimeOfDayChange,
  selectedMood,
  onMoodChange,
  favoritesOnly,
  onFavoritesOnlyChange,
  favoriteCount,
  layoutMode,
  onLayoutModeChange,
  density,
  onDensityChange,
  mobileDensity,
  onMobileDensityChange,
  showPlacards,
  onShowPlacardsChange,
  chapters,
  styleFamilies,
  filteredCount,
  totalCount,
  onClearAll,
  searchInputRef,
}: FilterBarProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeFilterCount = [
    selectedChapter !== 'all',
    selectedStyleFamily !== 'all',
    selectedTimeOfDay !== 'all',
    selectedMood !== 'all',
    favoritesOnly,
  ].filter(Boolean).length;

  const hasAnyFilter = activeFilterCount > 0 || search.trim().length > 0;

  return (
    <div className="sticky top-0 z-30 border-b border-hairline bg-ground/90 backdrop-blur-md transition-colors duration-500">
      <div className="mx-auto max-w-[1600px] px-3.5 py-2.5 sm:px-8 sm:py-3">
        {/* Primary Compact Row */}
        <div className="flex items-center gap-2">
          {/* Search Input */}
          <div className="relative min-w-0 flex-1 md:max-w-xs lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone/70" />
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search memory, Malay title, style…"
              aria-label="Search gallery scenes"
              className="h-9 w-full rounded-full border border-hairline bg-elevated/85 pl-8 pr-8 text-xs text-ink placeholder:text-stone/60 transition-all focus:border-pandan/55 focus:bg-elevated focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-stone hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-hairline px-1.5 py-0.5 font-mono text-[10px] text-stone/60 sm:inline">
                /
              </kbd>
            )}
          </div>

          {/* Desktop Chapter Quick Select */}
          <select
            value={selectedChapter}
            onChange={(e) => onChapterChange(e.target.value)}
            aria-label="Filter by chapter"
            className="hidden h-9 max-w-[200px] rounded-full border border-hairline bg-elevated/85 px-3 text-xs text-ink transition-colors hover:border-bata/45 focus:border-pandan/55 focus:outline-none xl:block"
          >
            <option value="all">All 10 Chapters</option>
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {String(ch.number).padStart(2, '0')} · {ch.name}
              </option>
            ))}
          </select>

          {/* Desktop Favorites Pill */}
          <button
            type="button"
            onClick={() => onFavoritesOnlyChange(!favoritesOnly)}
            aria-pressed={favoritesOnly}
            className={`hidden h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-all duration-300 ease-zen md:inline-flex ${
              favoritesOnly
                ? 'border-sambal/50 bg-sambal/15 text-sambal'
                : 'border-hairline bg-elevated/85 text-stone hover:border-sambal/40 hover:text-ink'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${favoritesOnly ? 'fill-current' : ''}`} />
            <span className="hidden lg:inline">Favorites</span>
            {favoriteCount > 0 && (
              <span className="font-mono text-[10px] opacity-85">{favoriteCount}</span>
            )}
          </button>

          {/* Filter & Chapters Slide-Down Trigger */}
          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            aria-expanded={filtersOpen}
            className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-all duration-300 ease-zen ${
              filtersOpen || activeFilterCount > 0
                ? 'border-bata/45 bg-bata/12 text-bata'
                : 'border-hairline bg-elevated/85 text-stone hover:border-bata/35 hover:text-ink'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="sm:hidden">Filter</span>
            <span className="hidden sm:inline md:hidden">Filter &amp; Chapters</span>
            <span className="hidden md:inline">Filters</span>
            {activeFilterCount > 0 && (
              <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-bata px-1 font-mono text-[10px] text-ground">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Mobile 1-Col / 2-Col Density Toggle (< 640px) */}
          <div
            role="group"
            aria-label="Mobile grid density"
            className="flex shrink-0 items-center rounded-full border border-hairline bg-surface/75 p-0.5 sm:hidden"
          >
            <button
              type="button"
              onClick={() => onMobileDensityChange('single')}
              title="1-Column Museum Walk"
              aria-label="1-Column Museum Walk"
              aria-pressed={mobileDensity === 'single'}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                mobileDensity === 'single' ? 'bg-elevated text-ink shadow-sm' : 'text-stone'
              }`}
            >
              <Square className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onMobileDensityChange('pair')}
              title="2-Column Cozy Grid"
              aria-label="2-Column Cozy Grid"
              aria-pressed={mobileDensity === 'pair'}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                mobileDensity === 'pair' ? 'bg-elevated text-ink shadow-sm' : 'text-stone'
              }`}
            >
              <Columns2 className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Right-Aligned Desktop View Switches */}
          <div className="ml-auto hidden items-center gap-1.5 sm:flex">
            {/* Placards vs Pure Wall Toggle */}
            <button
              type="button"
              onClick={() => onShowPlacardsChange(!showPlacards)}
              aria-pressed={showPlacards}
              title={
                showPlacards
                  ? 'Showing museum wall-label placards — click for Pure Wall'
                  : 'Pure Wall mode — click to show museum wall-label placards'
              }
              className={`hidden h-9 items-center gap-1.5 rounded-full border px-3 text-[11px] font-medium transition-all lg:inline-flex ${
                showPlacards
                  ? 'border-brass/45 bg-brass/14 text-ink'
                  : 'border-hairline bg-elevated/80 text-stone hover:text-ink'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-brass" />
              <span>{showPlacards ? 'Placards' : 'Pure Wall'}</span>
            </button>

            {/* Chaptered vs 5x20 Tapestry Toggle */}
            <div
              role="group"
              aria-label="Gallery layout"
              className="hidden items-center rounded-full border border-hairline bg-surface/70 p-0.5 md:flex"
            >
              <button
                type="button"
                onClick={() => onLayoutModeChange('chaptered')}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-all ${
                  layoutMode === 'chaptered'
                    ? 'bg-elevated text-ink shadow-sm'
                    : 'text-stone hover:text-ink'
                }`}
              >
                <Layers className="h-3 w-3" />
                <span>Chapters</span>
              </button>
              <button
                type="button"
                onClick={() => onLayoutModeChange('tapestry')}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-all ${
                  layoutMode === 'tapestry'
                    ? 'bg-elevated text-ink shadow-sm'
                    : 'text-stone hover:text-ink'
                }`}
              >
                <LayoutGrid className="h-3 w-3" />
                <span>5×20</span>
              </button>
            </div>

            {/* Desktop Grid Density Toggle (3-Col / 5x20 / 10x10) */}
            <div
              role="group"
              aria-label="Grid density"
              className="flex items-center rounded-full border border-hairline bg-surface/70 p-0.5"
            >
              <button
                type="button"
                onClick={() => onDensityChange('large')}
                title="3-Column Large Gallery"
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-all ${
                  density === 'large'
                    ? 'bg-elevated text-ink shadow-sm'
                    : 'text-stone hover:text-ink'
                }`}
              >
                <Grid2X2 className="h-3 w-3" />
                <span className="hidden xl:inline">3-Col</span>
              </button>
              <button
                type="button"
                onClick={() => onDensityChange('classic')}
                title="5×20 Classic Museum Grid"
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-all ${
                  density === 'classic'
                    ? 'bg-elevated text-ink shadow-sm'
                    : 'text-stone hover:text-ink'
                }`}
              >
                <LayoutGrid className="h-3 w-3" />
                <span className="hidden xl:inline">5×20</span>
              </button>
              <button
                type="button"
                onClick={() => onDensityChange('mosaic')}
                title="10×10 Mosaic Overview"
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-all ${
                  density === 'mosaic'
                    ? 'bg-elevated text-ink shadow-sm'
                    : 'text-stone hover:text-ink'
                }`}
              >
                <Grid3X3 className="h-3 w-3" />
                <span className="hidden xl:inline">10×10</span>
              </button>
            </div>
          </div>
        </div>

        {/* Collapsible Filter, Chapter & Display Drawer */}
        {filtersOpen && (
          <div className="mt-3 space-y-3.5 border-t border-hairline pt-3 animate-zen-in">
            {/* Mobile/Tablet Quick Display Toggles */}
            <div className="flex flex-wrap items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => onFavoritesOnlyChange(!favoritesOnly)}
                aria-pressed={favoritesOnly}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium md:hidden ${
                  favoritesOnly
                    ? 'border-sambal/50 bg-sambal/15 text-sambal'
                    : 'border-hairline bg-elevated text-stone'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${favoritesOnly ? 'fill-current' : ''}`} />
                <span>Favorites{favoriteCount > 0 ? ` (${favoriteCount})` : ''}</span>
              </button>

              <button
                type="button"
                onClick={() => onShowPlacardsChange(!showPlacards)}
                aria-pressed={showPlacards}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium ${
                  showPlacards
                    ? 'border-brass/50 bg-brass/14 text-ink'
                    : 'border-hairline bg-elevated text-stone'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 text-brass" />
                <span>{showPlacards ? 'Museum Placards: ON' : 'Pure Wall Mode'}</span>
              </button>

              <div className="flex items-center rounded-full border border-hairline bg-surface/70 p-0.5 md:hidden">
                <button
                  type="button"
                  onClick={() => onLayoutModeChange('chaptered')}
                  className={`rounded-full px-3 py-1 text-xs ${
                    layoutMode === 'chaptered' ? 'bg-elevated text-ink shadow-sm' : 'text-stone'
                  }`}
                >
                  Chapters
                </button>
                <button
                  type="button"
                  onClick={() => onLayoutModeChange('tapestry')}
                  className={`rounded-full px-3 py-1 text-xs ${
                    layoutMode === 'tapestry' ? 'bg-elevated text-ink shadow-sm' : 'text-stone'
                  }`}
                >
                  5×20 Tapestry
                </button>
              </div>
            </div>

            {/* Chapter Chips / Select on < xl */}
            <div className="space-y-1.5 xl:hidden">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                Chapters (01–10)
              </span>
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => onChapterChange('all')}
                  className={`shrink-0 rounded-full border px-3 py-1 text-[11px] transition-all ${
                    selectedChapter === 'all'
                      ? 'border-bata bg-bata text-ground'
                      : 'border-hairline bg-elevated/80 text-stone hover:text-ink'
                  }`}
                >
                  All 10
                </button>
                {chapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() =>
                      onChapterChange(selectedChapter === ch.id ? 'all' : ch.id)
                    }
                    className={`shrink-0 rounded-full border px-3 py-1 text-[11px] transition-all ${
                      selectedChapter === ch.id
                        ? 'border-bata bg-bata text-ground'
                        : 'border-hairline bg-elevated/80 text-stone hover:text-ink'
                    }`}
                  >
                    {String(ch.number).padStart(2, '0')} · {ch.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Style Family Pills */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                  Style Family (100 Unique BrushArena Mediums)
                </span>
                {selectedStyleFamily !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onStyleFamilyChange('all')}
                    className="text-[11px] text-pandan hover:underline"
                  >
                    Reset style
                  </button>
                )}
              </div>
              <div className="no-scrollbar flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => onStyleFamilyChange('all')}
                  className={`rounded-full border px-3 py-1 text-[11px] transition-all ${
                    selectedStyleFamily === 'all'
                      ? 'border-pandan bg-pandan text-ground'
                      : 'border-hairline bg-elevated/80 text-stone hover:border-pandan/45 hover:text-ink'
                  }`}
                >
                  All Styles
                </button>
                {styleFamilies.map((family) => (
                  <button
                    key={family}
                    type="button"
                    onClick={() =>
                      onStyleFamilyChange(selectedStyleFamily === family ? 'all' : family)
                    }
                    className={`rounded-full border px-3 py-1 text-[11px] transition-all ${
                      selectedStyleFamily === family
                        ? 'border-pandan bg-pandan text-ground'
                        : 'border-hairline bg-elevated/80 text-stone hover:border-pandan/45 hover:text-ink'
                    }`}
                  >
                    {family}
                  </button>
                ))}
              </div>
            </div>

            {/* Time of Day & Mood Selects */}
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedTimeOfDay}
                onChange={(e) => onTimeOfDayChange(e.target.value)}
                aria-label="Filter by time of day"
                className="h-9 rounded-full border border-hairline bg-elevated px-3 text-xs text-ink focus:border-pandan/50 focus:outline-none"
              >
                <option value="all">Any Time of Day</option>
                {TIME_OF_DAY_OPTIONS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>

              <select
                value={selectedMood}
                onChange={(e) => onMoodChange(e.target.value)}
                aria-label="Filter by mood"
                className="h-9 rounded-full border border-hairline bg-elevated px-3 text-xs text-ink focus:border-pandan/50 focus:outline-none"
              >
                <option value="all">Any Mood</option>
                {MOOD_OPTIONS.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Active Filter Summary Strip */}
        {hasAnyFilter && (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-hairline/70 pt-2 text-[11px] text-stone">
            <span>
              Showing <strong className="font-mono text-ink">{filteredCount}</strong> of{' '}
              <span className="font-mono">{totalCount}</span> memories
            </span>
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1 rounded-full border border-hairline px-2.5 py-0.5 text-[11px] text-sambal transition-colors hover:border-sambal/45 hover:bg-sambal/10"
            >
              <X className="h-3 w-3" />
              <span>Clear filters</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
