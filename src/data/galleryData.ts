import scenesRaw from '../../data/scenes.json';
import stylesRaw from '../../data/styles-mapped.json';
import type {
  Chapter,
  EnrichedScene,
  ScenesData,
  StyleMapping,
  StylesMappedData,
} from '../types/gallery';

const scenesData = scenesRaw as ScenesData;
const stylesData = stylesRaw as StylesMappedData;

const chapterMap = new Map<string, Chapter>(
  scenesData.chapters.map((chapter) => [chapter.id, chapter])
);

const styleMap = new Map<number, StyleMapping>(
  stylesData.mappings.map((mapping) => [mapping.sceneId, mapping])
);

export const GALLERY_TITLE = scenesData.title;
export const CHAPTERS: Chapter[] = scenesData.chapters;
export const STYLE_FAMILIES: string[] = stylesData.styleFamilies;
export const HAS_STYLES_MAPPED = stylesData.mappings.length === scenesData.scenes.length;

export const SCENES: EnrichedScene[] = scenesData.scenes.map((scene) => {
  const paddedId = String(scene.id).padStart(3, '0');
  const chapter = chapterMap.get(scene.chapterId) ?? scenesData.chapters[0];
  const style = styleMap.get(scene.id);
  if (!style) {
    throw new Error(`Missing style mapping for scene #${paddedId} (${scene.slug})`);
  }

  return {
    ...scene,
    paddedId,
    chapter,
    style,
    thumbUrl: `/artworks/thumb/${paddedId}.webp`,
    fullUrl: `/artworks/full/${paddedId}.png`,
    sketchUrl: `/sketches/${paddedId}.js`,
  };
});

export const SCENES_BY_ID = new Map<number, EnrichedScene>(
  SCENES.map((scene) => [scene.id, scene])
);

export const TIME_OF_DAY_OPTIONS = [
  { value: 'dawn', label: 'Dawn' },
  { value: 'morning', label: 'Morning' },
  { value: 'afternoon', label: 'Afternoon' },
  { value: 'golden-hour', label: 'Golden Hour' },
  { value: 'dusk', label: 'Dusk' },
  { value: 'night', label: 'Night' },
  { value: 'rainy', label: 'Monsoon Rain' },
] as const;

export const MOOD_OPTIONS = [
  { value: 'warm', label: 'Warm' },
  { value: 'serene', label: 'Serene' },
  { value: 'playful', label: 'Playful' },
  { value: 'cozy', label: 'Cozy' },
  { value: 'bustling', label: 'Bustling' },
  { value: 'festive', label: 'Festive' },
  { value: 'bittersweet', label: 'Bittersweet' },
] as const;
