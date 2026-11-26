import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS, SCENES, SCENES_BY_ID, STYLE_FAMILIES } from './data/galleryData';
import type {
  ArtworkViewMode,
  EnrichedScene,
  GridDensity,
  LayoutMode,
  MobileDensity,
  ThemeMode,
} from './types/gallery';
import { ambientAudio } from './utils/ambientAudio';
import { HeroHeader } from './components/HeroHeader';
import { FilterBar } from './components/FilterBar';
import { ArtworkCard } from './components/ArtworkCard';
import { ChapterCompass } from './components/ChapterCompass';
import { LightboxModal } from './components/LightboxModal';
import { KeyboardGuideModal } from './components/KeyboardGuideModal';

const STORAGE_THEME_KEY = 'balik-kampung-theme';
const STORAGE_FAVS_KEY = 'balik-kampung-favorites';
const STORAGE_PLACARDS_KEY = 'balik-kampung-placards';

function readInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'pagi' || saved === 'malam') return saved;
  } catch {
    // ignore storage errors
  }
  return 'pagi';
}

function readInitialFavorites(): Set<number> {
  try {
    const raw = localStorage.getItem(STORAGE_FAVS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return new Set(parsed.filter((n): n is number => typeof n === 'number'));
      }
    }
  } catch {
    // ignore
  }
  return new Set();
}

function readInitialPlacards(): boolean {
  try {
    const saved = localStorage.getItem(STORAGE_PLACARDS_KEY);
    if (saved === 'false') return false;
  } catch {
    // ignore
  }
  return true;
}

function parseHashState(): { sceneId: number | null; view: ArtworkViewMode } {
  const hash = window.location.hash.replace(/^#/, '').trim();
  if (!hash) return { sceneId: null, view: 'print' };
  const params = new URLSearchParams(hash);
  const rawScene = params.get('scene');
  if (!rawScene) return { sceneId: null, view: 'print' };
  const id = parseInt(rawScene, 10);
  if (!SCENES_BY_ID.has(id)) return { sceneId: null, view: 'print' };
  const rawView = params.get('view');
  const view: ArtworkViewMode =
    rawView === 'code' || rawView === 'live' ? rawView : 'print';
  return { sceneId: id, view };
}

function buildHash(sceneId: number | null, view: ArtworkViewMode): string {
  if (sceneId === null) return '';
  return view === 'print' ? `#scene=${sceneId}` : `#scene=${sceneId}&view=${view}`;
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [favorites, setFavorites] = useState<Set<number>>(readInitialFavorites);

  // Filter, placard & layout controls
  const [search, setSearch] = useState('');
  const [selectedChapter, setSelectedChapter] = useState('all');
  const [selectedStyleFamily, setSelectedStyleFamily] = useState('all');
  const [selectedTimeOfDay, setSelectedTimeOfDay] = useState('all');
  const [selectedMood, setSelectedMood] = useState('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('chaptered');
  const [density, setDensity] = useState<GridDensity>('classic');
  const [mobileDensity, setMobileDensity] = useState<MobileDensity>('single');
  const [showPlacards, setShowPlacards] = useState<boolean>(readInitialPlacards);

  // Active Lightbox scene & view mode (synced with #scene=N&view=code|live)
  const initialHash = useMemo(
    () =>
      typeof window !== 'undefined'
        ? parseHashState()
        : { sceneId: null, view: 'print' as ArtworkViewMode },
    []
  );
  const [activeSceneId, setActiveSceneId] = useState<number | null>(initialHash.sceneId);
  const [activeViewMode, setActiveViewMode] = useState<ArtworkViewMode>(initialHash.view);
  const [slideshowActive, setSlideshowActive] = useState(false);
  const [keyboardGuideOpen, setKeyboardGuideOpen] = useState(false);
  const [visibleChapterId, setVisibleChapterId] = useState<string | null>(
    CHAPTERS[0]?.id ?? null
  );

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sync theme attribute & browser chrome color
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'pagi' ? '#F5EFE4' : '#12110F');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Persist favorites & placard preference
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVS_KEY, JSON.stringify([...favorites]));
    } catch {
      // ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PLACARDS_KEY, String(showPlacards));
    } catch {
      // ignore
    }
  }, [showPlacards]);

  // Bidirectional URL hash sync (#scene=31, #scene=31&view=code, #scene=31&view=live)
  useEffect(() => {
    const desired = buildHash(activeSceneId, activeViewMode);
    if (desired && window.location.hash !== desired) {
      window.history.replaceState(null, '', desired);
    } else if (!desired && window.location.hash.startsWith('#scene=')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, [activeSceneId, activeViewMode]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashState();
      setActiveSceneId(next.sceneId);
      setActiveViewMode(next.view);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'pagi' ? 'malam' : 'pagi'));
  }, []);

  const toggleAudio = useCallback(async () => {
    const next = await ambientAudio.toggle();
    setAudioEnabled(next);
  }, []);

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const clearFilters = useCallback(() => {
    setSearch('');
    setSelectedChapter('all');
    setSelectedStyleFamily('all');
    setSelectedTimeOfDay('all');
    setSelectedMood('all');
    setFavoritesOnly(false);
  }, []);

  // Filtered scenes list
  const filteredScenes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SCENES.filter((scene) => {
      if (selectedChapter !== 'all' && scene.chapterId !== selectedChapter) return false;
      if (selectedStyleFamily !== 'all' && scene.style.styleFamily !== selectedStyleFamily)
        return false;
      if (selectedTimeOfDay !== 'all' && scene.timeOfDay !== selectedTimeOfDay) return false;
      if (selectedMood !== 'all' && scene.mood !== selectedMood) return false;
      if (favoritesOnly && !favorites.has(scene.id)) return false;

      if (q) {
        const haystack = [
          scene.paddedId,
          String(scene.id),
          scene.title,
          scene.localTitle,
          scene.memory,
          scene.chapter.name,
          scene.chapter.malaySubtitle,
          scene.style.styleName,
          scene.style.styleFamily,
          scene.style.mediumBadge,
          scene.style.brushArenaTitle,
          ...scene.tags,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [
    search,
    selectedChapter,
    selectedStyleFamily,
    selectedTimeOfDay,
    selectedMood,
    favoritesOnly,
    favorites,
  ]);

  // Group filtered scenes by chapter for Chaptered 5x2 view
  const groupedChapters = useMemo(() => {
    return CHAPTERS.map((chapter) => ({
      chapter,
      scenes: filteredScenes.filter((s) => s.chapterId === chapter.id),
    })).filter((group) => group.scenes.length > 0);
  }, [filteredScenes]);

  const showChaptered = layoutMode === 'chaptered';

  // Observe visible chapter sections for the Chapter Compass
  useEffect(() => {
    if (!showChaptered || groupedChapters.length === 0) return;

    const elements = groupedChapters
      .map((g) => document.getElementById(`chapter-${g.chapter.id}`))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          const id = visible[0].target.getAttribute('data-chapter-id');
          if (id) setVisibleChapterId(id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [showChaptered, groupedChapters]);

  const openScene = useCallback((scene: EnrichedScene, initialView: ArtworkViewMode = 'print') => {
    setActiveViewMode(initialView);
    setActiveSceneId(scene.id);
  }, []);

  const closeLightbox = useCallback(() => {
    setSlideshowActive(false);
    setActiveSceneId(null);
    setActiveViewMode('print');
  }, []);

  const handleSurpriseMe = useCallback(() => {
    const pool = filteredScenes.length > 0 ? filteredScenes : SCENES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) {
      setSlideshowActive(false);
      setActiveViewMode('print');
      setActiveSceneId(pick.id);
    }
  }, [filteredScenes]);

  const handleStartSlideshow = useCallback(() => {
    const pool = filteredScenes.length > 0 ? filteredScenes : SCENES;
    if (pool.length === 0) return;
    setActiveViewMode('print');
    setActiveSceneId((prev) => prev ?? pool[0].id);
    setSlideshowActive(true);
  }, [filteredScenes]);

  const handleJumpToChapter = useCallback((chapterId: string) => {
    const el = document.getElementById(`chapter-${chapterId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // Global keyboard shortcuts when Lightbox is closed
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        if (e.key === 'Escape') (e.target as HTMLElement).blur();
        return;
      }

      if (e.key === '?') {
        e.preventDefault();
        setKeyboardGuideOpen((v) => !v);
      } else if (e.key === 's' || e.key === 'S') {
        if (!e.metaKey && !e.ctrlKey) {
          e.preventDefault();
          toggleAudio();
        }
      } else if (e.key === '/' && activeSceneId === null) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSceneId, toggleAudio]);

  const activeScene = activeSceneId !== null ? SCENES_BY_ID.get(activeSceneId) ?? null : null;
  const lightboxScenes = useMemo(() => {
    if (!activeScene) return filteredScenes;
    if (filteredScenes.some((s) => s.id === activeScene.id)) return filteredScenes;
    return SCENES;
  }, [activeScene, filteredScenes]);

  // Responsive grid class: mobile 1-Col or 2-Col; tablet 3-Col; desktop 5×20 / 3-Col / 10×10
  const gridClassName = useMemo(() => {
    if (density === 'mosaic') {
      return 'grid grid-cols-4 gap-1.5 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 lg:gap-2';
    }
    const mobileCols = mobileDensity === 'single' ? 'grid-cols-1 gap-5' : 'grid-cols-2 gap-3';
    if (density === 'large') {
      return `grid ${mobileCols} sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7`;
    }
    // Classic 5×20 museum tapestry on desktop (1 or 2 cols mobile, 3 cols tablet, 5 cols desktop)
    return `grid ${mobileCols} sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5 xl:gap-6`;
  }, [density, mobileDensity]);

  return (
    <div id="top" className="paper-grain min-h-screen overflow-x-clip bg-ground text-ink">
      <HeroHeader
        theme={theme}
        onToggleTheme={toggleTheme}
        audioEnabled={audioEnabled}
        onToggleAudio={toggleAudio}
        onSurpriseMe={handleSurpriseMe}
        onStartSlideshow={handleStartSlideshow}
        onOpenKeyboardGuide={() => setKeyboardGuideOpen(true)}
        totalCount={SCENES.length}
        favoriteCount={favorites.size}
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        selectedChapter={selectedChapter}
        onChapterChange={setSelectedChapter}
        selectedStyleFamily={selectedStyleFamily}
        onStyleFamilyChange={setSelectedStyleFamily}
        selectedTimeOfDay={selectedTimeOfDay}
        onTimeOfDayChange={setSelectedTimeOfDay}
        selectedMood={selectedMood}
        onMoodChange={setSelectedMood}
        favoritesOnly={favoritesOnly}
        onFavoritesOnlyChange={setFavoritesOnly}
        favoriteCount={favorites.size}
        layoutMode={layoutMode}
        onLayoutModeChange={setLayoutMode}
        density={density}
        onDensityChange={setDensity}
        mobileDensity={mobileDensity}
        onMobileDensityChange={setMobileDensity}
        showPlacards={showPlacards}
        onShowPlacardsChange={setShowPlacards}
        chapters={CHAPTERS}
        styleFamilies={STYLE_FAMILIES}
        filteredCount={filteredScenes.length}
        totalCount={SCENES.length}
        onClearAll={clearFilters}
        searchInputRef={searchInputRef}
      />

      {/* Main Museum Exhibition Wall */}
      <main className="mx-auto max-w-[1600px] px-3.5 pb-24 pt-8 sm:px-8 sm:pt-10 xl:pr-14">
        {filteredScenes.length === 0 ? (
          <div className="mx-auto max-w-md py-24 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-bata">
              Quiet Corridor
            </p>
            <h2 className="mt-3 font-serif text-3xl text-ink">No memories match these filters</h2>
            <p className="mt-2 text-sm text-stone">
              Try broadening your search or clearing the active filters to return to all 100 scenes.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-full bg-pandan px-5 py-2.5 text-xs font-medium text-ground transition-opacity hover:opacity-90"
            >
              Show all 100 scenes
            </button>
          </div>
        ) : showChaptered ? (
          <div className="space-y-14 sm:space-y-20">
            {groupedChapters.map(({ chapter, scenes }) => (
              <section
                key={chapter.id}
                id={`chapter-${chapter.id}`}
                data-chapter-id={chapter.id}
                className="scroll-mt-24"
              >
                {/* Serene Retro Archival Chapter Header */}
                <div className="mb-6 sm:mb-7">
                  <div className="flex flex-col justify-between gap-2.5 pb-4 md:flex-row md:items-end">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-sm border border-bata/30 bg-bata/10 px-2 py-0.5 font-mono text-[11px] font-medium tracking-[0.16em] text-bata">
                          BAB {String(chapter.number).padStart(2, '0')}
                        </span>
                        <span className="h-px w-5 bg-brass/50" aria-hidden="true" />
                        <span className="font-serif text-base italic text-sambal">
                          {chapter.malaySubtitle}
                        </span>
                      </div>
                      <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.01em] text-ink sm:text-4xl">
                        {chapter.name}
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-stone sm:text-sm">
                        {chapter.description}
                      </p>
                    </div>

                    <span className="shrink-0 font-mono text-[11px] text-brass">
                      #{String(scenes[0].id).padStart(3, '0')}–#
                      {String(scenes[scenes.length - 1].id).padStart(3, '0')} · {scenes.length}{' '}
                      {scenes.length === 1 ? 'work' : 'works'}
                    </span>
                  </div>
                  <div className="buku-divider" aria-hidden="true" />
                </div>

                {/* 5×2 Chapter Grid */}
                <div className={gridClassName}>
                  {scenes.map((scene) => (
                    <ArtworkCard
                      key={scene.id}
                      scene={scene}
                      density={density}
                      mobileDensity={mobileDensity}
                      showPlacards={showPlacards}
                      isFavorite={favorites.has(scene.id)}
                      onToggleFavorite={toggleFavorite}
                      onSelect={openScene}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          /* Pure Unbroken 5×20 Tapestry View */
          <section aria-label="Unbroken 5 by 20 tapestry of 100 scenes">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3 text-xs text-stone">
              <span className="font-mono uppercase tracking-[0.18em] text-bata">
                Unbroken Tapestry · {filteredScenes.length} Works
              </span>
              <span className="hidden font-serif italic sm:inline">
                100 distinct generative JavaScript canvases flowing in sequence
              </span>
            </div>
            <div className={gridClassName}>
              {filteredScenes.map((scene) => (
                <ArtworkCard
                  key={scene.id}
                  scene={scene}
                  density={density}
                  mobileDensity={mobileDensity}
                  showPlacards={showPlacards}
                  isFavorite={favorites.has(scene.id)}
                  onToggleFavorite={toggleFavorite}
                  onSelect={openScene}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Quiet Archival Colophon Footer */}
      <footer className="border-t border-hairline bg-surface/40">
        <div className="mx-auto max-w-2xl px-6 py-12 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bata">
            Pameran Memori · Edisi 90-an
          </p>
          <p className="mt-2 font-serif text-2xl text-ink">Balik Kampung</p>
          <p className="mt-2 text-xs leading-relaxed text-stone">
            A calm retrospective of 1990s–2000s Malaysian childhood across Peninsular Malaysia,
            Sabah &amp; Sarawak. Every artwork is pure procedural JavaScript painted on WebGL with{' '}
            <span className="font-mono text-ink/85">p5.js</span> +{' '}
            <span className="font-mono text-ink/85">p5.brush</span>, spanning 100 distinct
            BrushArena mediums.
          </p>
          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-brass">
            Selamat Pulang · 100 Scenes · 100 Styles · 100 JS Programs
          </p>
        </div>
        <div className="kopitiam-mosaic-strip" aria-hidden="true" />
      </footer>

      {/* Desktop Right-Edge Chapter Compass + Mobile Chapter Sheet + Back to Top */}
      <ChapterCompass
        chapters={groupedChapters.map((g) => g.chapter)}
        activeChapterId={visibleChapterId}
        visible={showChaptered && groupedChapters.length > 1 && activeScene === null}
        onJumpToChapter={handleJumpToChapter}
      />

      {/* Full-Size Immersive Lightbox */}
      {activeScene && (
        <LightboxModal
          scene={activeScene}
          scenes={lightboxScenes}
          theme={theme}
          viewMode={activeViewMode}
          onViewModeChange={setActiveViewMode}
          isFavorite={favorites.has(activeScene.id)}
          slideshowActive={slideshowActive}
          onToggleSlideshow={() => setSlideshowActive((v) => !v)}
          onStopSlideshow={() => setSlideshowActive(false)}
          onToggleFavorite={toggleFavorite}
          onSelectScene={(next) => setActiveSceneId(next.id)}
          onClose={closeLightbox}
        />
      )}

      {/* Keyboard Shortcuts Guide Modal */}
      <KeyboardGuideModal
        open={keyboardGuideOpen}
        onClose={() => setKeyboardGuideOpen(false)}
      />
    </div>
  );
}
