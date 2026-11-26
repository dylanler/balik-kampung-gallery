import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileCode2,
  Heart,
  Image as ImageIcon,
  Info,
  Link2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ArtworkViewMode, EnrichedScene, ThemeMode } from '../types/gallery';
import { tokenizeJsLine } from '../utils/codeHighlight';

interface LightboxModalProps {
  scene: EnrichedScene;
  scenes: EnrichedScene[];
  theme: ThemeMode;
  viewMode: ArtworkViewMode;
  onViewModeChange: (mode: ArtworkViewMode) => void;
  isFavorite: boolean;
  slideshowActive: boolean;
  onToggleSlideshow: () => void;
  onStopSlideshow: () => void;
  onToggleFavorite: (id: number) => void;
  onSelectScene: (scene: EnrichedScene) => void;
  onClose: () => void;
}

const ZOOM_STEPS = [1, 1.75, 2.5] as const;
const SPEED_STEPS = [0.5, 1, 2] as const;
const SLIDESHOW_MS = 8000;

type TimelapseSpeed = (typeof SPEED_STEPS)[number];

// In-memory cache of fetched sketch source code
const sketchSourceCache = new Map<string, string>();

async function fetchSketchSource(url: string): Promise<string | null> {
  if (sketchSourceCache.has(url)) return sketchSourceCache.get(url)!;
  const res = await fetch(url);
  if (!res.ok) return null;
  const text = await res.text();
  if (text.trimStart().startsWith('<!doctype') || text.trimStart().startsWith('<html')) {
    return null;
  }
  sketchSourceCache.set(url, text);
  return text;
}

export function LightboxModal({
  scene,
  scenes,
  theme,
  viewMode,
  onViewModeChange,
  isFavorite,
  slideshowActive,
  onToggleSlideshow,
  onStopSlideshow,
  onToggleFavorite,
  onSelectScene,
  onClose,
}: LightboxModalProps) {
  const [drawerOpen, setDrawerOpen] = useState<boolean>(true);
  const [zenMode, setZenMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Print image + zoom/pan state
  const [printSrc, setPrintSrc] = useState<string>(scene.fullUrl);
  const [printStatus, setPrintStatus] = useState<'loading' | 'loaded' | 'missing'>('loading');
  const [zoomIndex, setZoomIndex] = useState(0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragOriginRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const lastTapRef = useRef<number>(0);

  // Live p5.brush sandbox + Timelapse state
  const [liveSeed, setLiveSeed] = useState<number | null>(null);
  const [liveKey, setLiveKey] = useState(0);
  const [liveStatus, setLiveStatus] = useState<'recording' | 'ready' | 'error'>('recording');
  const [liveMeta, setLiveMeta] = useState<{
    elapsedMs: number;
    seed: number;
    totalFrames: number;
    totalBlends: number;
  } | null>(null);
  const [liveError, setLiveError] = useState<string | null>(null);
  const [tlPlaying, setTlPlaying] = useState(false);
  const [tlProgress, setTlProgress] = useState(0);
  const [tlOp, setTlOp] = useState('background()');
  const [tlSpeed, setTlSpeed] = useState<TimelapseSpeed>(1);

  // JS source viewer state
  const [sourceCode, setSourceCode] = useState<string | null>(
    () => sketchSourceCache.get(scene.sketchUrl) ?? null
  );
  const [sourceStatus, setSourceStatus] = useState<'idle' | 'loading' | 'loaded' | 'missing'>(
    () => (sketchSourceCache.has(scene.sketchUrl) ? 'loaded' : 'idle')
  );

  // Toast & swatch feedback
  const [toast, setToast] = useState<string | null>(null);
  const [copiedSwatch, setCopiedSwatch] = useState<string | null>(null);

  const modalRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const scrubberActiveRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const zoom = ZOOM_STEPS[zoomIndex];

  const currentIndex = useMemo(
    () => Math.max(0, scenes.findIndex((s) => s.id === scene.id)),
    [scenes, scene.id]
  );

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  const postToSandbox = useCallback((msg: Record<string, unknown>) => {
    iframeRef.current?.contentWindow?.postMessage(msg, '*');
  }, []);

  const goPrev = useCallback(() => {
    if (scenes.length <= 1) return;
    const prevIdx = (currentIndex - 1 + scenes.length) % scenes.length;
    onSelectScene(scenes[prevIdx]);
  }, [currentIndex, scenes, onSelectScene]);

  const goNext = useCallback(() => {
    if (scenes.length <= 1) return;
    const nextIdx = (currentIndex + 1) % scenes.length;
    onSelectScene(scenes[nextIdx]);
  }, [currentIndex, scenes, onSelectScene]);

  // Reset per-scene states when scene changes
  useEffect(() => {
    setPrintSrc(scene.fullUrl);
    setPrintStatus('loading');
    setZoomIndex(0);
    setPan({ x: 0, y: 0 });
    setLiveSeed(null);
    setLiveKey((k) => k + 1);
    setLiveStatus('recording');
    setLiveMeta(null);
    setLiveError(null);
    setTlPlaying(false);
    setTlProgress(0);
    setTlOp('background()');
    const cached = sketchSourceCache.get(scene.sketchUrl) ?? null;
    setSourceCode(cached);
    setSourceStatus(cached ? 'loaded' : 'idle');
    mobileScrollRef.current?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [scene]);

  // Lock body scroll while lightbox is mounted
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Center active thumbnail in bottom scrubber
  useEffect(() => {
    scrubberActiveRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [scene.id, zenMode]);

  // Load JS source code whenever user enters Code view
  useEffect(() => {
    if (viewMode !== 'code') return;
    if (sketchSourceCache.has(scene.sketchUrl)) {
      setSourceCode(sketchSourceCache.get(scene.sketchUrl)!);
      setSourceStatus('loaded');
      return;
    }

    let cancelled = false;
    setSourceStatus('loading');

    fetchSketchSource(scene.sketchUrl)
      .then((text) => {
        if (cancelled) return;
        if (text === null) {
          setSourceStatus('missing');
        } else {
          setSourceCode(text);
          setSourceStatus('loaded');
        }
      })
      .catch(() => {
        if (!cancelled) setSourceStatus('missing');
      });

    return () => {
      cancelled = true;
    };
  }, [viewMode, scene.sketchUrl]);

  // Listen for sandbox postMessage events (TIMELAPSE_*, PAINT_*, EXPORT_PNG_RESULT)
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || typeof data !== 'object') return;
      if (data.id && data.id !== scene.paddedId) return;

      if (data.type === 'TIMELAPSE_READY') {
        setLiveStatus('ready');
        setLiveError(null);
        setLiveMeta({
          elapsedMs: data.elapsedMs ?? 0,
          seed: data.seed ?? 0,
          totalFrames: data.totalFrames ?? 0,
          totalBlends: data.totalBlends ?? 0,
        });
        setTlPlaying((data.totalFrames ?? 0) >= 2);
        setTlProgress(0);
        setTlOp('background()');
        // Forward current selected speed to newly loaded iframe
        iframeRef.current?.contentWindow?.postMessage(
          { type: 'TIMELAPSE_SPEED', speed: tlSpeed },
          '*'
        );
      } else if (data.type === 'TIMELAPSE_PROGRESS') {
        setTlProgress(typeof data.progress === 'number' ? data.progress : 0);
        if (typeof data.op === 'string') setTlOp(data.op);
        if (typeof data.playing === 'boolean') setTlPlaying(data.playing);
      } else if (data.type === 'TIMELAPSE_COMPLETE') {
        setTlPlaying(false);
        setTlProgress(1);
        setTlOp('Finished');
      } else if (data.type === 'PAINT_DONE') {
        setLiveMeta((prev) => ({
          elapsedMs: data.elapsedMs ?? prev?.elapsedMs ?? 0,
          seed: data.seed ?? prev?.seed ?? 0,
          totalFrames: prev?.totalFrames ?? 0,
          totalBlends: prev?.totalBlends ?? 0,
        }));
      } else if (data.type === 'PAINT_ERROR') {
        setLiveStatus('error');
        setTlPlaying(false);
        setLiveError(data.error || 'Unable to execute p5.brush sketch.');
      } else if (data.type === 'EXPORT_PNG_RESULT' && data.dataUrl) {
        const a = document.createElement('a');
        a.href = data.dataUrl;
        a.download = `balik-kampung-${scene.paddedId}-${scene.slug}-seed-${data.seed || 'live'}.png`;
        a.click();
        showToast('Exported live 1200×1200 PNG');
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [scene.paddedId, scene.slug, showToast, tlSpeed]);

  // Fullscreen sync
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await modalRef.current?.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // ignore
    }
  }, []);

  // Gentle 8-second Zen Slideshow timer (pauses while inspecting code, zoomed, or watching live timelapse)
  useEffect(() => {
    if (!slideshowActive || zoom > 1 || viewMode === 'code' || (viewMode === 'live' && tlPlaying))
      return;
    const timer = window.setTimeout(() => {
      goNext();
    }, SLIDESHOW_MS);
    return () => window.clearTimeout(timer);
  }, [slideshowActive, scene.id, zoom, viewMode, tlPlaying, goNext]);

  const handleSelectView = useCallback(
    (nextMode: ArtworkViewMode) => {
      onViewModeChange(nextMode);
      if (nextMode !== 'print') {
        setZoomIndex(0);
        setPan({ x: 0, y: 0 });
      }
      if (nextMode === 'live') {
        setLiveStatus('recording');
        setLiveError(null);
        setTlPlaying(false);
        setTlProgress(0);
        setTlOp('background()');
        setLiveKey((k) => k + 1);
      }
    },
    [onViewModeChange]
  );

  const handleRepaint = useCallback(() => {
    const nextSeed = Math.floor(100000 + Math.random() * 899999);
    onViewModeChange('live');
    setZoomIndex(0);
    setPan({ x: 0, y: 0 });
    setLiveSeed(nextSeed);
    setLiveStatus('recording');
    setLiveError(null);
    setTlPlaying(false);
    setTlProgress(0);
    setTlOp('background()');
    setLiveKey((k) => k + 1);
  }, [onViewModeChange]);

  const handleTimelapseTogglePlay = useCallback(() => {
    if (liveStatus !== 'ready') return;
    if (tlPlaying) {
      setTlPlaying(false);
      postToSandbox({ type: 'TIMELAPSE_PAUSE' });
    } else if (tlProgress >= 0.999) {
      setTlPlaying(true);
      setTlProgress(0);
      postToSandbox({ type: 'TIMELAPSE_REPLAY' });
    } else {
      setTlPlaying(true);
      postToSandbox({ type: 'TIMELAPSE_PLAY' });
    }
  }, [liveStatus, tlPlaying, tlProgress, postToSandbox]);

  const handleTimelapseReplay = useCallback(() => {
    if (liveStatus !== 'ready') return;
    setTlPlaying(true);
    setTlProgress(0);
    postToSandbox({ type: 'TIMELAPSE_REPLAY' });
  }, [liveStatus, postToSandbox]);

  const handleTimelapseSeek = useCallback(
    (nextProgress: number) => {
      if (liveStatus !== 'ready') return;
      setTlProgress(nextProgress);
      setTlPlaying(false);
      postToSandbox({ type: 'TIMELAPSE_SEEK', progress: nextProgress, pause: true });
    },
    [liveStatus, postToSandbox]
  );

  const handleCycleSpeed = useCallback(() => {
    const idx = SPEED_STEPS.indexOf(tlSpeed);
    const next = SPEED_STEPS[(idx + 1) % SPEED_STEPS.length];
    setTlSpeed(next);
    postToSandbox({ type: 'TIMELAPSE_SPEED', speed: next });
  }, [tlSpeed, postToSandbox]);

  const handleZoomIn = useCallback(() => {
    onStopSlideshow();
    setZoomIndex((i) => Math.min(ZOOM_STEPS.length - 1, i + 1));
  }, [onStopSlideshow]);

  const handleZoomOut = useCallback(() => {
    setZoomIndex((i) => {
      const next = Math.max(0, i - 1);
      if (next === 0) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);

  const handleCycleZoom = useCallback(() => {
    onStopSlideshow();
    setZoomIndex((i) => {
      const next = (i + 1) % ZOOM_STEPS.length;
      if (next === 0) setPan({ x: 0, y: 0 });
      return next;
    });
  }, [onStopSlideshow]);

  const handleDownloadPng = useCallback(() => {
    if (viewMode === 'live' && iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage({ type: 'EXPORT_PNG' }, '*');
      return;
    }
    const a = document.createElement('a');
    a.href = scene.fullUrl;
    a.download = `balik-kampung-${scene.paddedId}-${scene.slug}.png`;
    a.click();
    showToast('Downloading 1200×1200 archival PNG');
  }, [viewMode, scene.fullUrl, scene.paddedId, scene.slug, showToast]);

  const handleDownloadCode = useCallback(async () => {
    try {
      const text = sourceCode ?? (await fetchSketchSource(scene.sketchUrl));
      if (!text) {
        showToast('Sketch file not available yet');
        return;
      }
      setSourceCode(text);
      setSourceStatus('loaded');
      const blob = new Blob([text], { type: 'application/javascript;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `balik-kampung-${scene.paddedId}-${scene.slug}.js`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Downloaded balik-kampung-${scene.paddedId}-${scene.slug}.js`);
    } catch {
      showToast('Unable to download .js sketch');
    }
  }, [sourceCode, scene.sketchUrl, scene.paddedId, scene.slug, showToast]);

  const handleCopyCode = useCallback(async () => {
    const text = sourceCode ?? (await fetchSketchSource(scene.sketchUrl));
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${scene.paddedId}.js to clipboard`);
    } catch {
      showToast('Unable to copy code');
    }
  }, [sourceCode, scene.sketchUrl, scene.paddedId, showToast]);

  const handleCopyDeepLink = useCallback(async () => {
    const suffix = viewMode === 'print' ? '' : `&view=${viewMode}`;
    const url = `${window.location.origin}${window.location.pathname}#scene=${scene.id}${suffix}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast(`Copied link to #${scene.paddedId}`);
    } catch {
      showToast('Copy failed — use address bar URL');
    }
  }, [scene.id, scene.paddedId, viewMode, showToast]);

  const handleCopyHex = useCallback(
    async (hex: string) => {
      try {
        await navigator.clipboard.writeText(hex);
        setCopiedSwatch(hex);
        showToast(`Copied ${hex.toUpperCase()}`);
        window.setTimeout(() => setCopiedSwatch((c) => (c === hex ? null : c)), 1400);
      } catch {
        // ignore
      }
    },
    [showToast]
  );

  // Keyboard shortcuts inside Lightbox
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape') {
        e.preventDefault();
        if (zenMode) setZenMode(false);
        else onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === ' ') {
        e.preventDefault();
        if (viewMode === 'live' && liveStatus === 'ready') {
          handleTimelapseTogglePlay();
        } else {
          onToggleSlideshow();
        }
      } else if (e.key === 'i' || e.key === 'I') {
        e.preventDefault();
        setZenMode(false);
        setDrawerOpen((v) => !v);
      } else if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        setZenMode((v) => !v);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'c' || e.key === 'C') {
        if (!e.metaKey && !e.ctrlKey) {
          e.preventDefault();
          handleSelectView(viewMode === 'code' ? 'print' : 'code');
        }
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        handleSelectView(viewMode === 'live' ? 'print' : 'live');
      } else if (e.key === 'r' || e.key === 'R') {
        if (!e.metaKey && !e.ctrlKey) {
          e.preventDefault();
          handleRepaint();
        }
      } else if (e.key === 'd' || e.key === 'D') {
        if (!e.metaKey && !e.ctrlKey) {
          e.preventDefault();
          handleDownloadPng();
        }
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        if (viewMode === 'print') handleZoomIn();
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        if (viewMode === 'print') handleZoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        setZoomIndex(0);
        setPan({ x: 0, y: 0 });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    zenMode,
    viewMode,
    liveStatus,
    goPrev,
    goNext,
    onClose,
    onToggleSlideshow,
    handleTimelapseTogglePlay,
    toggleFullscreen,
    handleSelectView,
    handleRepaint,
    handleDownloadPng,
    handleZoomIn,
    handleZoomOut,
  ]);

  // Sandbox iframe URL — passes timelapse=1 so every live render records & plays stroke-by-stroke!
  const sandboxSrc = useMemo(() => {
    const params = new URLSearchParams({
      id: scene.paddedId,
      dpr: '1',
      bg: 'transparent',
      timelapse: '1',
    });
    if (liveSeed !== null) params.set('seed', String(liveSeed));
    return `/sandbox.html?${params.toString()}`;
  }, [scene.paddedId, liveSeed]);

  // Pre-tokenized JS source lines
  const highlightedLines = useMemo(() => {
    if (!sourceCode) return [];
    return sourceCode.split(/\r?\n/).map((line) => tokenizeJsLine(line));
  }, [sourceCode]);

  // Horizontal touch swipe on stage (Artwork mode when not zoomed)
  const onTouchStart = (e: React.TouchEvent) => {
    if (zoom > 1 || viewMode !== 'print' || e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || zoom > 1 || viewMode !== 'print' || e.changedTouches.length !== 1)
      return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx > 0) goPrev();
      else goNext();
    }
  };

  // Drag-to-pan + double-tap zoom support
  const onPointerDown = (e: React.PointerEvent) => {
    if (viewMode !== 'print') return;
    if (e.pointerType === 'touch' && zoom === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        handleCycleZoom();
      }
      lastTapRef.current = now;
      return;
    }
    if (zoom <= 1) return;
    setIsDragging(true);
    dragOriginRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !dragOriginRef.current) return;
    const maxOffset = (zoom - 1) * 320;
    const nx = Math.max(
      -maxOffset,
      Math.min(maxOffset, dragOriginRef.current.panX + (e.clientX - dragOriginRef.current.x))
    );
    const ny = Math.max(
      -maxOffset,
      Math.min(maxOffset, dragOriginRef.current.panY + (e.clientY - dragOriginRef.current.y))
    );
    setPan({ x: nx, y: ny });
  };

  const onPointerUp = () => {
    setIsDragging(false);
    dragOriginRef.current = null;
  };

  // Neighboring scenes for desktop bottom scrubber
  const scrubberScenes = useMemo(() => {
    if (scenes.length <= 15) return scenes;
    const half = 7;
    let start = Math.max(0, currentIndex - half);
    const end = Math.min(scenes.length, start + 15);
    start = Math.max(0, end - 15);
    return scenes.slice(start, end);
  }, [scenes, currentIndex]);

  const [c1, c2, c3] = [
    scene.palette[0] || '#1E5B3A',
    scene.palette[1] || '#C85A2B',
    scene.palette[2] || '#F5EFE4',
  ];

  const tlPct = Math.round(tlProgress * 100);
  const tlFinished = liveStatus === 'ready' && tlProgress >= 0.999;

  // Serene Museum Timelapse Control Bar (shown directly under square live canvas on desktop & mobile)
  const timelapseControlBar =
    viewMode === 'live' && !zenMode ? (
      <div
        data-testid="timelapse-bar"
        className="mt-2.5 w-full rounded-xl border border-hairline bg-elevated/95 px-3 py-2.5 shadow-sm backdrop-blur-md sm:px-4"
      >
        <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-3">
          {/* Play / Pause / Replay Primary Pill */}
          <button
            type="button"
            disabled={liveStatus !== 'ready'}
            onClick={handleTimelapseTogglePlay}
            aria-label={
              tlPlaying ? 'Pause timelapse' : tlFinished ? 'Replay timelapse' : 'Play timelapse'
            }
            title={
              tlPlaying
                ? 'Pause timelapse (Space)'
                : tlFinished
                  ? 'Replay timelapse (Space)'
                  : 'Play timelapse (Space)'
            }
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pandan text-ground shadow-sm transition-opacity hover:opacity-90 disabled:opacity-45 sm:h-9 sm:w-9"
          >
            {tlPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : tlFinished ? (
              <RotateCcw className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4 translate-x-[1px] fill-current" />
            )}
          </button>

          {/* Interactive Scrubber + Live JS Operation Callout */}
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
              <span
                data-testid="timelapse-op"
                className="truncate font-medium text-ink"
              >
                {liveStatus === 'recording'
                  ? 'Recording brushstrokes…'
                  : tlFinished
                    ? `Finished · ${liveMeta?.totalFrames || 0} layers`
                    : `${tlOp} · ${tlPct}%`}
              </span>
              {liveMeta && liveStatus === 'ready' && (
                <span className="hidden shrink-0 text-stone sm:inline">
                  Seed #{liveMeta.seed}
                </span>
              )}
            </div>

            <div className="relative flex h-5 items-center">
              <div className="pointer-events-none relative h-1.5 w-full overflow-hidden rounded-full bg-surface">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-pandan via-bata to-sambal transition-[width] duration-75"
                  style={{ width: `${tlPct}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={1000}
                step={1}
                disabled={liveStatus !== 'ready'}
                value={Math.round(tlProgress * 1000)}
                onChange={(e) => handleTimelapseSeek(Number(e.target.value) / 1000)}
                aria-label="Scrub painting timelapse"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-default"
              />
            </div>
          </div>

          {/* Speed Cycle, Replay, and New-Seed Repaint */}
          <div className="flex w-full items-center justify-end gap-1.5 sm:w-auto sm:shrink-0">
            <button
              type="button"
              disabled={liveStatus !== 'ready'}
              onClick={handleCycleSpeed}
              title="Change timelapse playback speed"
              className="inline-flex h-11 min-w-[44px] items-center justify-center rounded-full border border-hairline bg-ground/90 px-2.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-bata/50 hover:text-bata disabled:opacity-40 sm:h-8 sm:min-w-[40px]"
            >
              {tlSpeed}×
            </button>

            <button
              type="button"
              disabled={liveStatus !== 'ready'}
              onClick={handleTimelapseReplay}
              title="Replay timelapse from bare ground"
              aria-label="Replay timelapse from start"
              className="inline-flex h-11 items-center gap-1 rounded-full border border-hairline bg-ground/90 px-3 text-xs font-medium text-stone transition-colors hover:border-pandan/45 hover:text-pandan disabled:opacity-40 sm:h-8 sm:px-2.5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="sm:hidden lg:inline">Replay</span>
            </button>

            <button
              type="button"
              onClick={handleRepaint}
              title="Repaint live with a fresh random seed (R)"
              className="inline-flex h-11 items-center gap-1 rounded-full border border-sambal/45 bg-sambal/12 px-3 text-xs font-medium text-sambal transition-all hover:bg-sambal hover:text-ground sm:h-8 sm:px-2.5"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${liveStatus === 'recording' ? 'animate-spin' : ''}`}
              />
              <span>New Seed</span>
            </button>
          </div>
        </div>
      </div>
    ) : null;

  // Shared Museum Placard + Style DNA content
  const placardContent = (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-bata">
          <span>
            Ch. {String(scene.chapter.number).padStart(2, '0')} · {scene.chapter.name}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-3xl font-medium leading-tight text-ink">
          {scene.title}
        </h3>
        <p className="mt-1 font-serif text-lg italic text-stone">{scene.localTitle}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-brass/35 bg-surface px-2.5 py-0.5 font-mono text-[10px] text-ink">
            #{scene.paddedId} · R{scene.row}C{scene.col}
          </span>
          <span className="rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-[11px] text-stone">
            {scene.era}
          </span>
          <span className="rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-[11px] capitalize text-stone">
            {scene.timeOfDay.replace('-', ' ')}
          </span>
          <span className="rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-[11px] capitalize text-stone">
            {scene.mood}
          </span>
        </div>
      </div>

      {/* Heartfelt Malaysian Nostalgia Memory */}
      <div className="border-l-2 border-sambal/50 pl-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
          Museum Placard · Memory
        </p>
        <p className="mt-2 text-[14px] leading-[1.78] text-ink/92">{scene.memory}</p>
      </div>

      {/* Clickable 5-Color Pigment Swatches */}
      <div>
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
            Pigment Palette
          </p>
          <span className="text-[10px] text-stone/70">Tap swatch to copy</span>
        </div>
        <div className="mt-2.5 grid grid-cols-5 gap-2">
          {scene.palette.slice(0, 5).map((hex, i) => (
            <button
              key={`${hex}-${i}`}
              type="button"
              onClick={() => handleCopyHex(hex)}
              className="group flex flex-col items-center gap-1.5 focus:outline-none"
            >
              <span
                className="flex h-10 w-full items-center justify-center rounded-lg border border-black/10 shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5"
                style={{ backgroundColor: hex }}
              >
                {copiedSwatch === hex && <Check className="h-3.5 w-3.5 text-white drop-shadow" />}
              </span>
              <span className="font-mono text-[9.5px] text-stone group-hover:text-ink">
                {hex.toUpperCase()}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* BrushArena Style DNA */}
      <div className="rounded-xl border border-hairline bg-surface/65 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-pandan">
            BrushArena Style DNA
          </p>
          <span className="rounded-full bg-pandan/14 px-2 py-0.5 text-[10px] font-medium text-pandan">
            {scene.style.styleFamily}
          </span>
        </div>

        <p className="mt-2 font-serif text-xl font-medium text-ink">{scene.style.styleName}</p>

        <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-stone">
          <span className="rounded border border-hairline bg-elevated px-2 py-0.5 font-medium text-ink/85">
            {scene.style.mediumBadge}
          </span>
          <span>
            Inspired by: <em className="text-ink/85">{scene.style.brushArenaTitle}</em>
          </span>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-stone">{scene.style.p5BrushRecipe}</p>

        {scene.style.brushesToUse && scene.style.brushesToUse.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-hairline/70 pt-2.5">
            {scene.style.brushesToUse.map((b) => (
              <span
                key={b}
                className="rounded bg-elevated px-2 py-0.5 font-mono text-[10px] text-bata"
              >
                {b}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Tags */}
      {scene.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {scene.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[10px] text-stone"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );

  // Main Stage Inner Content (Artwork Print | Live p5.brush Timelapse | JS Source Code)
  const renderStageBody = () => {
    if (viewMode === 'code') {
      return (
        <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-hairline bg-elevated shadow-2xl">
          {/* Code Stage Header */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-hairline bg-surface/75 px-3.5 py-2.5 sm:px-4">
            <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-ink">
              <FileCode2 className="h-4 w-4 shrink-0 text-bata" />
              <span className="truncate">public/sketches/{scene.paddedId}.js</span>
              {sourceCode && (
                <span className="hidden text-stone sm:inline">
                  · {highlightedLines.length} lines · {(sourceCode.length / 1024).toFixed(1)} KB
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={!sourceCode}
                onClick={handleCopyCode}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-hairline bg-elevated px-3 text-xs font-medium text-ink transition-colors hover:border-bata/50 hover:text-bata disabled:opacity-40"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy JS</span>
              </button>
              <button
                type="button"
                disabled={!sourceCode}
                onClick={handleDownloadCode}
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-bata px-3 text-xs font-medium text-ground transition-opacity hover:opacity-90 disabled:opacity-40"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download .js</span>
              </button>
            </div>
          </div>

          {/* Scrollable Syntax-Tinted Code Canvas */}
          <div className="min-h-0 flex-1 overflow-auto bg-ground/95 p-3 font-code text-[11.5px] leading-[1.65] sm:p-4 sm:text-[12px]">
            {sourceStatus === 'loading' && (
              <div className="flex h-full min-h-[240px] items-center justify-center font-mono text-xs text-stone">
                Loading p5.brush program #{scene.paddedId}…
              </div>
            )}

            {sourceStatus === 'missing' && (
              <div className="flex h-full min-h-[240px] flex-col items-center justify-center p-6 text-center">
                <p className="font-serif text-xl text-ink">Sketch source unavailable</p>
                <p className="mt-1 font-mono text-xs text-stone">
                  Expected at /sketches/{scene.paddedId}.js
                </p>
              </div>
            )}

            {sourceStatus === 'loaded' && sourceCode && (
              <pre className="m-0">
                {highlightedLines.map((tokens, lineIdx) => (
                  <div key={lineIdx} className="flex hover:bg-surface/40">
                    <span className="w-10 shrink-0 select-none pr-3 text-right text-stone/45">
                      {lineIdx + 1}
                    </span>
                    <code className="whitespace-pre">
                      {tokens.map((tok, tokIdx) => (
                        <span
                          key={tokIdx}
                          className={tok.type === 'plain' ? undefined : `code-${tok.type}`}
                        >
                          {tok.value}
                        </span>
                      ))}
                    </code>
                  </div>
                ))}
              </pre>
            )}
          </div>
        </div>
      );
    }

    if (viewMode === 'live') {
      return (
        <div className="relative h-full w-full overflow-hidden rounded-lg border border-hairline bg-elevated p-1.5 shadow-2xl sm:p-2">
          <div
            className="relative h-full w-full overflow-hidden rounded-[4px] border border-hairline/70"
            style={{ backgroundColor: scene.style.groundColor || c3 }}
          >
            <iframe
              key={`${scene.paddedId}-${liveKey}`}
              ref={iframeRef}
              src={sandboxSrc}
              title={`Live p5.brush timelapse for ${scene.title}`}
              className="h-full w-full border-0 bg-transparent"
              sandbox="allow-scripts allow-same-origin"
            />

            {liveStatus === 'recording' && (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-ground/65 backdrop-blur-[3px]">
                <div className="flex items-center gap-2.5 rounded-full border border-hairline bg-elevated/95 px-4 py-2.5 shadow-lg">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin text-pandan" />
                  <span className="font-mono text-xs text-ink">
                    Preparing #{scene.paddedId} timelapse…
                  </span>
                </div>
              </div>
            )}

            {liveStatus === 'error' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-ground/92 p-6 text-center backdrop-blur-sm">
                <p className="font-serif text-xl text-ink">Live canvas unavailable</p>
                <p className="mt-2 max-w-sm font-mono text-xs text-stone">{liveError}</p>
                <button
                  type="button"
                  onClick={() => handleSelectView('print')}
                  className="mt-4 rounded-full border border-hairline bg-elevated px-4 py-2 text-xs text-ink hover:border-pandan"
                >
                  Return to Artwork Print
                </button>
              </div>
            )}
          </div>
        </div>
      );
    }

    // Default: Full-Size 1200x1200 Archived Print with Archival Mat & Zoom/Pan
    return (
      <div className="relative h-full w-full overflow-hidden rounded-lg border border-hairline bg-elevated p-1.5 shadow-2xl sm:p-2.5">
        <div
          className="relative h-full w-full overflow-hidden rounded-[4px] border border-hairline/70"
          style={{ backgroundColor: scene.style.groundColor || c3 }}
        >
          {printStatus !== 'missing' ? (
            <div
              onClick={(e) => {
                if ((e.nativeEvent as PointerEvent).pointerType === 'touch') return;
                if (!isDragging) handleCycleZoom();
              }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              className={`relative h-full w-full select-none overflow-hidden ${
                zoom > 1
                  ? isDragging
                    ? 'cursor-grabbing'
                    : 'cursor-grab'
                  : 'cursor-zoom-in'
              }`}
            >
              <img
                src={printSrc}
                alt={`${scene.title} — ${scene.style.styleName}`}
                draggable={false}
                onLoad={() => setPrintStatus('loaded')}
                onError={() => {
                  if (printSrc === scene.fullUrl) setPrintSrc(scene.thumbUrl);
                  else setPrintStatus('missing');
                }}
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                }}
                className={`h-full w-full object-contain transition-transform ${
                  isDragging ? 'duration-0' : 'duration-300 ease-zen'
                } ${printStatus === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
              />

              {printStatus === 'loading' && (
                <div className="absolute inset-0 flex items-center justify-center bg-surface/55">
                  <span className="font-mono text-xs text-stone">Loading 1200×1200 print…</span>
                </div>
              )}

              {zoom > 1 && !zenMode && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomIndex(0);
                    setPan({ x: 0, y: 0 });
                  }}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-hairline bg-ground/90 px-3 py-1.5 font-mono text-[11px] text-ink shadow-md backdrop-blur-md hover:text-pandan"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{zoom}× · Drag to pan</span>
                </button>
              )}
            </div>
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center p-8 text-center"
              style={{
                background: `radial-gradient(circle at 24% 28%, ${c1}55 0%, transparent 56%), radial-gradient(circle at 78% 72%, ${c2}50 0%, transparent 58%), ${c3}`,
              }}
            >
              <span className="rounded-full bg-ground/85 px-3 py-1 font-mono text-xs text-ink">
                #{scene.paddedId} · Print Pending
              </span>
              <h3 className="mt-4 font-serif text-3xl text-ink">{scene.title}</h3>
              <button
                type="button"
                onClick={() => handleSelectView('live')}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-pandan px-4 py-2 text-xs font-medium text-ground"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Paint Live with p5.brush</span>
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Artwork #${scene.paddedId}: ${scene.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-ground/[0.97] text-ink backdrop-blur-xl animate-zen-in"
    >
      {/* Whisper-thin Zen Slideshow Progress Bar */}
      {slideshowActive && zoom === 1 && viewMode !== 'code' && !(viewMode === 'live' && tlPlaying) && (
        <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-hairline">
          <div
            key={`${scene.id}-${slideshowActive}`}
            className="h-full w-full bg-pandan animate-slideshow-bar"
          />
        </div>
      )}

      {/* Top Minimal Floating Control Bar */}
      {!zenMode && (
        <div className="safe-top flex shrink-0 items-center justify-between gap-2 border-b border-hairline bg-ground/90 px-3 pb-2.5 backdrop-blur-md sm:px-5 sm:py-2.5">
          {/* Left: Scene stamp & title */}
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 rounded-full border border-brass/35 bg-surface px-2 py-0.5 font-mono text-[10.5px] text-ink sm:px-2.5 sm:text-[11px]">
              #{scene.paddedId}
              <span className="hidden sm:inline"> · R{scene.row}C{scene.col}</span>
            </span>
            <h2 className="hidden truncate font-serif text-lg font-medium text-ink md:block sm:text-xl">
              {scene.title}
            </h2>
          </div>

          {/* Center: 3-Mode Segmented Switcher (Artwork | Paint Live | JS Code) */}
          <div className="flex items-center gap-1.5">
            <div
              role="tablist"
              aria-label="Scene viewing mode"
              className="flex items-center rounded-full border border-hairline bg-surface/85 p-0.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'print'}
                onClick={() => handleSelectView('print')}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition-all sm:px-3 ${
                  viewMode === 'print'
                    ? 'bg-elevated text-ink shadow-sm'
                    : 'text-stone hover:text-ink'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>Artwork</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'live'}
                onClick={() => handleSelectView('live')}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition-all sm:px-3 ${
                  viewMode === 'live'
                    ? 'bg-pandan text-ground shadow-sm'
                    : 'text-stone hover:text-ink'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Paint Live</span>
                <span className="sm:hidden">Live</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'code'}
                onClick={() => handleSelectView('code')}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition-all sm:px-3 ${
                  viewMode === 'code'
                    ? 'bg-bata text-ground shadow-sm'
                    : 'text-stone hover:text-ink'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>JS Code</span>
              </button>
            </div>
          </div>

          {/* Right: Desktop Tools + Always-Visible Close Button */}
          <div className="flex shrink-0 items-center gap-1">
            {viewMode === 'print' && (
              <div className="hidden items-center gap-0.5 rounded-full border border-hairline bg-elevated/80 p-0.5 lg:flex">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoomIndex === 0}
                  title="Zoom out (-)"
                  aria-label="Zoom out"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-stone transition-colors hover:text-ink disabled:opacity-35"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoomIndex(0);
                    setPan({ x: 0, y: 0 });
                  }}
                  title="Reset zoom (0)"
                  className="min-w-[36px] font-mono text-[10px] text-stone hover:text-ink"
                >
                  {zoom}×
                </button>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoomIndex === ZOOM_STEPS.length - 1}
                  title="Zoom in (+)"
                  aria-label="Zoom in"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-stone transition-colors hover:text-ink disabled:opacity-35"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onToggleSlideshow}
              title={slideshowActive ? 'Pause Zen slideshow (Space)' : 'Start Zen slideshow (Space)'}
              aria-pressed={slideshowActive}
              className={`hidden h-8 w-8 items-center justify-center rounded-full border transition-colors sm:flex ${
                slideshowActive
                  ? 'border-pandan bg-pandan text-ground'
                  : 'border-hairline bg-elevated/80 text-stone hover:text-ink'
              }`}
            >
              {slideshowActive ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setZenMode(true)}
              title="Zen Mode — hide chrome (H)"
              aria-label="Hide controls (Zen Mode)"
              className="hidden h-8 w-8 items-center justify-center rounded-full border border-hairline bg-elevated/80 text-stone transition-colors hover:text-ink sm:flex"
            >
              <EyeOff className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              title="Toggle fullscreen (F)"
              aria-label="Toggle fullscreen"
              className="hidden h-8 w-8 items-center justify-center rounded-full border border-hairline bg-elevated/80 text-stone transition-colors hover:text-ink md:flex"
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              title="Toggle Museum Placard drawer (I)"
              aria-pressed={drawerOpen}
              className={`hidden h-8 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition-colors lg:inline-flex ${
                drawerOpen
                  ? 'border-brass/50 bg-brass/15 text-ink'
                  : 'border-hairline bg-elevated/80 text-stone hover:text-ink'
              }`}
            >
              <Info className="h-3.5 w-3.5 text-brass" />
              <span>Placard</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              title="Close lightbox (Esc)"
              aria-label="Close lightbox"
              className="ml-0.5 flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-elevated/90 text-ink transition-colors hover:border-sambal/50 hover:text-sambal sm:h-8 sm:w-8"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area: Single Smooth Scroll on Mobile (<1024px) | Split Stage + Side Drawer on Desktop (>=1024px) */}
      <div
        ref={mobileScrollRef}
        className="relative flex min-h-0 flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden"
      >
        {/* Stage Column */}
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative flex shrink-0 flex-col items-center justify-center p-3 sm:p-5 lg:min-h-0 lg:flex-1 lg:overflow-hidden lg:p-5"
        >
          {/* Desktop Floating Prev Chevron */}
          {!zenMode && scenes.length > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous scene"
              title="Previous (←)"
              className="absolute left-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-elevated/88 text-ink shadow-md backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-pandan/45 lg:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {/* Stage + Timelapse Playback Wrapper */}
          <div
            className={`flex flex-col items-center transition-all duration-500 ease-zen ${
              viewMode === 'code'
                ? zenMode
                  ? 'h-[86vh] w-[min(94vw,1120px)]'
                  : 'h-[58vh] w-full max-w-[920px] lg:h-[min(80vh,860px)]'
                : viewMode === 'live'
                  ? zenMode
                    ? 'w-[min(90vh,92vw)]'
                    : drawerOpen
                      ? 'w-full max-w-[min(92vw,520px)] lg:w-[min(71vh,calc(100vw-500px))] lg:max-w-[740px]'
                      : 'w-full max-w-[min(92vw,580px)] lg:w-[min(73vh,88vw)] lg:max-w-[780px]'
                  : zenMode
                    ? 'w-[min(90vh,92vw)]'
                    : drawerOpen
                      ? 'w-full max-w-[min(92vw,520px)] lg:w-[min(80vh,calc(100vw-490px))] lg:max-w-[820px]'
                      : 'w-full max-w-[min(92vw,580px)] lg:w-[min(82vh,90vw)] lg:max-w-[860px]'
            }`}
          >
            <div className={viewMode === 'code' ? 'h-full w-full' : 'aspect-square w-full'}>
              {renderStageBody()}
            </div>
            {timelapseControlBar}
          </div>

          {/* Desktop Floating Next Chevron */}
          {!zenMode && scenes.length > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next scene"
              title="Next (→)"
              className="absolute right-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-elevated/88 text-ink shadow-md backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-pandan/45 lg:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}

          {/* Mobile / Tablet Quick Action + Prev/Next Controls (< 1024px) */}
          {!zenMode && (
            <div className="mt-3 w-full max-w-[min(92vw,580px)] space-y-2.5 lg:hidden">
              {/* Prev / Index / Next & Print Zoom */}
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={scenes.length <= 1}
                  className="inline-flex h-11 items-center gap-1 rounded-full border border-hairline bg-elevated px-3.5 text-xs font-medium text-ink disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev</span>
                </button>

                <div className="flex items-center gap-2">
                  {viewMode === 'print' && (
                    <button
                      type="button"
                      onClick={handleCycleZoom}
                      className="inline-flex h-11 items-center gap-1.5 rounded-full border border-hairline bg-elevated px-3.5 font-mono text-xs text-stone"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span>{zoom}×</span>
                    </button>
                  )}
                  <span className="font-mono text-[11px] text-stone">
                    {currentIndex + 1}/{scenes.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  disabled={scenes.length <= 1}
                  className="inline-flex h-11 items-center gap-1 rounded-full border border-hairline bg-elevated px-3.5 text-xs font-medium text-ink disabled:opacity-40"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Tactile Mobile Download PNG + Download JS + Favorite + Link Row */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-pandan px-2.5 text-[11.5px] font-medium text-ground"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" />
                  <span>{viewMode === 'live' ? 'Export PNG' : 'Download PNG'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCode}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-bata/45 bg-bata/12 px-2.5 text-[11.5px] font-medium text-bata"
                >
                  <Code2 className="h-3.5 w-3.5 shrink-0" />
                  <span>Download .js</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(scene.id)}
                  aria-pressed={isFavorite}
                  aria-label="Toggle favorite"
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${
                    isFavorite
                      ? 'border-sambal/50 bg-sambal/15 text-sambal'
                      : 'border-hairline bg-elevated text-stone'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
                </button>

                <button
                  type="button"
                  onClick={handleCopyDeepLink}
                  aria-label="Copy link"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-hairline bg-elevated text-stone"
                >
                  <Link2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Subtle Exit-Zen Pill */}
          {zenMode && (
            <button
              type="button"
              onClick={() => setZenMode(false)}
              className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-1.5 rounded-full border border-hairline bg-elevated/85 px-3.5 py-2 font-mono text-[11px] text-stone opacity-75 backdrop-blur-md transition-opacity hover:opacity-100"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Show controls (H)</span>
            </button>
          )}
        </div>

        {/* Mobile Stacked Museum Placard Sheet (< 1024px) */}
        {!zenMode && (
          <section className="safe-bottom border-t border-hairline bg-elevated/95 px-4 py-6 sm:px-6 lg:hidden">
            <div className="mx-auto max-w-[580px]">{placardContent}</div>
          </section>
        )}

        {/* Desktop Collapsible Side Museum Placard & Downloads Drawer (>= 1024px) */}
        {!zenMode && drawerOpen && (
          <aside className="hidden w-[410px] shrink-0 flex-col border-l border-hairline bg-elevated/95 backdrop-blur-md lg:flex xl:w-[440px]">
            {/* Drawer Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-hairline px-5 py-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
                Archival Wall Label
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                {currentIndex + 1} / {scenes.length}
              </span>
            </div>

            {/* Scrollable Placard & Style DNA Body */}
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">{placardContent}</div>

            {/* Persistent Tactile Download & Action Footer */}
            <div className="shrink-0 space-y-2 border-t border-hairline bg-ground/70 px-5 py-3.5">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  title="Download 1200×1200 PNG (D)"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-pandan px-3 text-xs font-medium text-ground transition-opacity hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{viewMode === 'live' ? 'Export PNG' : 'Download PNG'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCode}
                  title={`Download ${scene.paddedId}.js source`}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-bata/45 bg-bata/10 px-3 text-xs font-medium text-bata transition-colors hover:bg-bata hover:text-ground"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Download .js</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleSelectView(viewMode === 'code' ? 'print' : 'code')}
                  className="text-[11px] font-medium text-bata hover:underline"
                >
                  {viewMode === 'code' ? '← Return to Artwork' : 'Inspect JS source (C) →'}
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(scene.id)}
                    aria-pressed={isFavorite}
                    title={isFavorite ? 'Remove favorite' : 'Add to favorites'}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                      isFavorite
                        ? 'border-sambal/50 bg-sambal/15 text-sambal'
                        : 'border-hairline bg-elevated text-stone hover:border-sambal/40 hover:text-sambal'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyDeepLink}
                    title={`Copy deep link (#scene=${scene.id})`}
                    aria-label="Copy deep link"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-elevated text-stone transition-colors hover:border-pandan/45 hover:text-ink"
                  >
                    <Link2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Desktop Bottom Quiet Thumbnail Scrubber Strip */}
      {!zenMode && scenes.length > 1 && (
        <div className="hidden shrink-0 items-center justify-center border-t border-hairline bg-ground/88 px-4 py-2 backdrop-blur-md lg:flex">
          <div className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto px-2 py-0.5">
            {scrubberScenes.map((item) => {
              const active = item.id === scene.id;
              return (
                <button
                  key={item.id}
                  ref={active ? scrubberActiveRef : undefined}
                  type="button"
                  onClick={() => onSelectScene(item)}
                  title={`#${item.paddedId} · ${item.title}`}
                  className={`relative h-10 w-10 shrink-0 overflow-hidden rounded-md border transition-all duration-300 ease-zen ${
                    active
                      ? 'scale-110 border-sambal ring-2 ring-sambal/35'
                      : 'border-hairline opacity-60 hover:opacity-100'
                  }`}
                  style={{
                    backgroundColor: item.style.groundColor || item.palette[2] || '#EAE1D0',
                  }}
                >
                  <img
                    src={item.thumbUrl}
                    alt={`#${item.paddedId}`}
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = 'none';
                    }}
                    className="h-full w-full object-cover"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-black/50 text-center font-mono text-[8px] leading-tight text-white">
                    {item.paddedId}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Subtle Toast Feedback */}
      {toast && (
        <div
          role="status"
          className={`pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-hairline px-4 py-1.5 text-xs font-medium shadow-lg backdrop-blur-md animate-zen-in lg:bottom-16 ${
            theme === 'pagi' ? 'bg-ink text-ground' : 'bg-elevated text-ink'
          }`}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
