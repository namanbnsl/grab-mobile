import type { LucideIcon } from 'lucide-react';

export type GrabObjectType =
  | 'LINK'
  | 'NOTE'
  | 'TASK'
  | 'EVENT'
  | 'PLACE'
  | 'CONTACT'
  | 'TABLE'
  | 'CODE'
  | 'TEXT';

export type GrabColor =
  | 'lime'
  | 'blue'
  | 'coral'
  | 'yellow'
  | 'pink'
  | 'lavender'
  | 'purple'
  | 'emerald';

export type GrabViewMode = 'grid' | 'list';

export interface GrabAction {
  id: string;
  label: string;
  type: 'open_url' | 'copy_text' | 'toggle_task' | 'open_map' | 'add_calendar' | 'share';
  payload?: string;
}

export interface GrabItem {
  id: string;
  type: GrabObjectType;
  icon?: LucideIcon;
  title: string;
  detail: string;
  source: string;
  time: string;
  timestamp?: number;
  color: GrabColor;
  tag: string;
  url?: string;
  completed?: boolean;
  rawContent?: string;
  actions?: GrabAction[];
}

export type GrabFilter = 'All grabs' | 'Links' | 'Notes' | 'Tasks' | 'Events' | 'Places' | 'Code';
