
import type React from 'react';

export interface CardItem {
  // FIX: Changed icon type from React.ReactNode to React.ElementType.
  // This allows the icon component to be rendered as a JSX tag, resolving type errors
  // in `SlideRenderer.tsx` where it's used as <Icon ... />.
  icon?: React.ElementType;
  title: string;
  text: string;
}

export interface BulletPoint {
  // FIX: Added optional `title` property.
  // Some bullet points in `constants.ts` have a title and some don't.
  // This makes the type consistent with the data.
  title?: string;
  text: string;
}

export interface QRCodeItem {
  title: string;
  image?: string;
}

export interface SlideData {
  id: number;
  layout: 'title' | 'intro' | 'two-column' | 'three-column' | 'chapter' | 'list-image' | 'flow-diagram' | 'bullet-image' | 'call-to-action' | 'next-steps' | 'final' | 'contact';
  chapter?: string;
  title: string;
  subtitle?: string;
  paragraphs?: string[];
  cards?: CardItem[];
  image?: string;
  bullets?: BulletPoint[];
  isNew?: boolean;
  qrCodes?: QRCodeItem[];
}
