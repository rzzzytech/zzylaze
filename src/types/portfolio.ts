export type ProjectCategory = 'ded' | '3d' | 'graphic';
export type TrackFilter = 'all' | ProjectCategory;
export type MediaPlacementMode = 'append' | 'cover' | 'replace';

export interface BlueprintInfo {
  sheet: string;
  heading: string;
  meta: string;
  variant?: 'sld' | 'panel' | 'busbar' | 'canopy' | 'landmark' | 'vector' | 'siteplan';
}

export interface ProjectMediaItem {
  id: string;
  src: string;
  caption: string;
  blueprint?: BlueprintInfo;
}

export interface PortfolioProject {
  id: string;
  code: string;
  category: ProjectCategory;
  categoryBadge: string;
  title: string;
  location: string;
  year: string;
  watermarkNotice?: string;
  description: string;
  specs: string[];
  media: ProjectMediaItem[];
}

export type CustomMediaMap = Record<string, ProjectMediaItem[]>;
