export type TimeOfDay =
  | 'dawn'
  | 'morning'
  | 'afternoon'
  | 'golden-hour'
  | 'dusk'
  | 'night'
  | 'rainy';

export type Mood =
  | 'warm'
  | 'playful'
  | 'serene'
  | 'bustling'
  | 'cozy'
  | 'festive'
  | 'bittersweet';

export interface Chapter {
  id: string;
  number: number;
  name: string;
  malaySubtitle: string;
  description: string;
}

export interface Scene {
  id: number;
  slug: string;
  chapterId: string;
  chapterIndex: number;
  row: number;
  col: number;
  title: string;
  localTitle: string;
  era: string;
  timeOfDay: TimeOfDay;
  mood: Mood;
  memory: string;
  visualBrief: string;
  palette: string[];
  tags: string[];
}

export interface ScenesData {
  title: string;
  chapters: Chapter[];
  scenes: Scene[];
}

export interface StyleMapping {
  sceneId: number;
  sceneSlug: string;
  brushArenaIndex: number;
  brushArenaTitle: string;
  brushArenaModel?: string;
  brushArenaRefJs?: string;
  styleName: string;
  styleFamily: string;
  mediumBadge: string;
  groundColor: string;
  frameTreatment?: string;
  brushesToUse?: string[];
  p5BrushRecipe: string;
}

export interface StylesMappedData {
  version: number;
  styleFamilies: string[];
  mappings: StyleMapping[];
}

export interface EnrichedScene extends Scene {
  paddedId: string;
  chapter: Chapter;
  style: StyleMapping;
  thumbUrl: string;
  fullUrl: string;
  sketchUrl: string;
}

export type ThemeMode = 'pagi' | 'malam';
export type LayoutMode = 'chaptered' | 'tapestry';
export type GridDensity = 'classic' | 'large' | 'mosaic';
export type MobileDensity = 'single' | 'pair';
export type ArtworkViewMode = 'print' | 'live' | 'code';
