// src/components/StoryblokProvider.tsx
'use client';

import { storyblokInit } from '@storyblok/react/rsc';
import MediaItem from './MediaItem';

const components = {
  media_item: MediaItem,
};

storyblokInit({
  components,
  enableFallbackComponent: true,
});

export default function StoryblokProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
