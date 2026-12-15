// The shapes of a project's `media` list (src/content.config.ts), for Gallery.astro.
import type { ImageMetadata } from 'astro';

export interface Pic {
  image: ImageMetadata;
  alt: string;
}
export type Media =
  | (Pic & { credit?: string })
  | { carousel: Pic[]; label: string; credit?: string }
  | {
      video: string;
      poster: string;
      label: string;
      width: number;
      height: number;
      autoplay: boolean;
      loop: boolean;
      credit?: string;
    };
