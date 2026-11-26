import { memo, useState } from 'react';
import { Code2, Download, Heart, Sparkles } from 'lucide-react';
import type { ArtworkViewMode, EnrichedScene, GridDensity, MobileDensity } from '../types/gallery';

interface ArtworkCardProps {
  scene: EnrichedScene;
  density: GridDensity;
  mobileDensity: MobileDensity;
  showPlacards: boolean;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onSelect: (scene: EnrichedScene, initialView?: ArtworkViewMode) => void;
}

export const ArtworkCard = memo(function ArtworkCard({
  scene,
  density,
  mobileDensity,
  showPlacards,
  isFavorite,
  onToggleFavorite,
  onSelect,
}: ArtworkCardProps) {
  const [imgState, setImgState] = useState<'loading' | 'loaded' | 'missing'>('loading');

  const [c1, c2, c3, c4, c5] = [
    scene.palette[0] || '#1E5B3A',
    scene.palette[1] || '#C85A2B',
    scene.palette[2] || '#F5EFE4',
    scene.palette[3] || '#28527A',
    scene.palette[4] || '#B08948',
  ];

  const isMosaic = density === 'mosaic';
  const compactMobilePair = mobileDensity === 'pair';

  const handleQuickDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    const a = document.createElement('a');
    a.href = scene.fullUrl;
    a.download = `balik-kampung-${scene.paddedId}-${scene.slug}.png`;
    a.click();
  };

  return (
    <article
      className={`group relative flex min-w-0 flex-col ${
        isMosaic ? '' : 'transition-transform duration-500 ease-zen hover:-translate-y-0.5'
      }`}
    >
      {/* Retro Archival Matted Print Frame */}
      <div
        className={`relative transition-shadow duration-500 ease-zen ${
          isMosaic
            ? ''
            : 'rounded-lg border border-hairline bg-elevated p-1.5 shadow-sm group-hover:shadow-[var(--shadow-soft)] sm:p-2'
        }`}
      >
        <button
          type="button"
          onClick={() => onSelect(scene, 'print')}
          aria-label={`Open #${scene.paddedId} ${scene.title}`}
          className={`relative block aspect-square w-full overflow-hidden border border-hairline/80 bg-surface text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-pandan ${
            isMosaic ? 'rounded-[4px]' : 'rounded-[4px]'
          }`}
        >
          {/* Soft ground matching artwork style */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ backgroundColor: scene.style.groundColor || c3 }}
          />

          {imgState !== 'missing' ? (
            <img
              src={scene.thumbUrl}
              alt={`${scene.title} — ${scene.style.styleName}`}
              loading="lazy"
              decoding="async"
              onLoad={() => setImgState('loaded')}
              onError={() => setImgState('missing')}
              className={`relative h-full w-full object-cover transition-all duration-700 ease-zen ${
                imgState === 'loaded' ? 'scale-100 opacity-100' : 'scale-[1.015] opacity-0'
              } group-hover:scale-[1.028]`}
            />
          ) : (
            <div
              className="relative flex h-full w-full flex-col justify-between p-3.5"
              style={{
                background: `radial-gradient(circle at 22% 24%, ${c1}55 0%, transparent 56%), radial-gradient(circle at 80% 76%, ${c2}50 0%, transparent 58%), linear-gradient(145deg, ${c3} 0%, ${c4}40 100%)`,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-ground/80 px-2 py-0.5 font-mono text-[10px] text-ink backdrop-blur-sm">
                  #{scene.paddedId}
                </span>
                <Sparkles className="h-3.5 w-3.5 text-ink/50" />
              </div>
              {!isMosaic && (
                <div className="flex items-center gap-1">
                  {[c1, c2, c3, c4, c5].map((hex, i) => (
                    <span
                      key={`${hex}-${i}`}
                      className="h-2.5 w-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Shimmer veil while thumbnail loads */}
          {imgState === 'loading' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 animate-pulse bg-surface/60"
            />
          )}

          {/* Calm Hover Vignette */}
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-black/72 via-black/28 to-transparent transition-opacity duration-300 ease-zen ${
              isMosaic
                ? 'inset-0 p-2 opacity-0 group-hover:opacity-100'
                : 'px-2.5 pb-2 pt-9 opacity-0 group-hover:opacity-100'
            }`}
          >
            {isMosaic ? (
              <div className="mt-auto">
                <p className="font-mono text-[9px] text-white/80">#{scene.paddedId}</p>
                <p className="line-clamp-2 text-[11px] font-medium leading-tight text-white">
                  {scene.title}
                </p>
              </div>
            ) : (
              <p className="truncate font-serif text-xs italic text-white/95 sm:text-sm">
                {scene.style.styleName}
              </p>
            )}
          </div>
        </button>

        {/* Discreet Favorite Heart on Print Mat Corner */}
        {!isMosaic && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(scene.id);
            }}
            aria-label={
              isFavorite ? `Remove ${scene.title} from favorites` : `Save ${scene.title} to favorites`
            }
            aria-pressed={isFavorite}
            className={`absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ease-zen ${
              isFavorite
                ? 'bg-ground/92 text-sambal opacity-100 shadow-sm'
                : 'bg-black/30 text-white/90 opacity-0 hover:bg-ground/92 hover:text-sambal group-hover:opacity-100 sm:opacity-0'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        )}
      </div>

      {/* Museum Wall-Label Placard (Default ON) vs Pure Wall Resting Caption */}
      {!isMosaic && showPlacards && (
        <div className="mt-2 flex flex-1 flex-col rounded-md border border-hairline/75 bg-elevated/72 px-2.5 py-2.5 sm:px-3 sm:py-2.5">
          {/* Row 1: Catalog Stamp & Era */}
          <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-stone/80">
            <span className="font-medium text-bata">#{scene.paddedId}</span>
            <span className="truncate text-brass">{scene.era}</span>
          </div>

          {/* Row 2: Title & Italic Malay Subtitle */}
          <button
            type="button"
            onClick={() => onSelect(scene, 'print')}
            className="mt-1 text-left focus:outline-none"
          >
            <h3
              className={`font-serif font-medium leading-snug text-ink transition-colors group-hover:text-pandan ${
                compactMobilePair ? 'line-clamp-1 text-[15px] sm:text-[17px]' : 'text-[17px] sm:text-[17px]'
              }`}
            >
              {scene.title}
            </h3>
            <p className="truncate font-serif text-[12px] italic leading-snug text-stone/90">
              {scene.localTitle}
            </p>
          </button>

          {/* Row 3: Subtle 1–2 Line Art-Museum Wall-Label Description */}
          <p
            className={`mt-1.5 text-[11px] leading-[1.52] text-stone/85 ${
              compactMobilePair ? 'line-clamp-2' : 'line-clamp-2'
            }`}
          >
            {scene.memory}
          </p>

          {/* Row 4: Medium Badge + Quiet Code & Download Actions */}
          <div className="mt-auto flex items-center justify-between gap-1.5 border-t border-hairline/65 pt-2">
            <span
              title={`${scene.style.styleName} (${scene.style.styleFamily})`}
              className="min-w-0 truncate rounded-sm border border-pandan/20 bg-pandan/8 px-1.5 py-0.5 font-mono text-[9.5px] text-pandan"
            >
              {scene.style.mediumBadge}
            </span>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(scene, 'code');
                }}
                title={`View JS code (${scene.paddedId}.js)`}
                aria-label={`View JavaScript code for ${scene.title}`}
                className="inline-flex h-7 items-center gap-1 rounded border border-hairline bg-ground/80 px-1.5 font-mono text-[10px] text-stone transition-colors hover:border-bata/45 hover:text-bata"
              >
                <Code2 className="h-3 w-3" />
                <span className={compactMobilePair ? 'hidden sm:inline' : 'inline'}>JS</span>
              </button>
              <button
                type="button"
                onClick={handleQuickDownload}
                title={`Download 1200×1200 PNG (#${scene.paddedId})`}
                aria-label={`Download PNG for ${scene.title}`}
                className="inline-flex h-7 w-7 items-center justify-center rounded border border-hairline bg-ground/80 text-stone transition-colors hover:border-pandan/45 hover:text-pandan"
              >
                <Download className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Minimal Caption when Pure Wall Mode is Active */}
      {!isMosaic && !showPlacards && (
        <div className="mt-2 flex items-baseline justify-between gap-2 px-0.5">
          <button
            type="button"
            onClick={() => onSelect(scene, 'print')}
            className="min-w-0 flex-1 text-left focus:outline-none"
          >
            <div className="flex items-baseline gap-1.5">
              <span className="shrink-0 font-mono text-[10px] text-bata/80">
                #{scene.paddedId}
              </span>
              <h3 className="truncate text-[13px] font-medium leading-snug text-ink transition-colors group-hover:text-pandan">
                {scene.title}
              </h3>
            </div>
            {density === 'large' && (
              <p className="mt-0.5 truncate font-serif text-xs italic text-stone">
                {scene.localTitle} · {scene.style.mediumBadge}
              </p>
            )}
          </button>
        </div>
      )}
    </article>
  );
});
