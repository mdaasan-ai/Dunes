import { LucideIcon } from 'lucide-react';

export enum SlideType {
  TITLE = 'TITLE',
  LANDING = 'LANDING',
  BULLET_LIST = 'BULLET_LIST',
  TWO_COLUMN = 'TWO_COLUMN',
  TIMELINE = 'TIMELINE',
  TABLE = 'TABLE',
  GRID_CARDS = 'GRID_CARDS',
  CLOSING = 'CLOSING',
  APP_SHOWCASE = 'APP_SHOWCASE',
  DASHBOARD_SHOWCASE = 'DASHBOARD_SHOWCASE',
}

export interface SlideData {
  id: string;
  type: SlideType;
  title?: string;
  subtitle?: string;
  content?: any; 
  icon?: LucideIcon;
  backgroundImage?: string;
}

export interface InvestmentItem {
  component: string;
  cost: number;
}

export interface TimelinePhase {
  phase: string;
  title: string;
  duration: string;
  deliverables: string[];
}