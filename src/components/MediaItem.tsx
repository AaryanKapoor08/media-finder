// src/components/MediaItem.tsx
'use client';
import { storyblokEditable } from '@storyblok/react/rsc';

export default function MediaItem({ blok }: any) {
  return (
    <article {...storyblokEditable(blok)}>
      <h3>{blok.title || 'Untitled media item'}</h3>
      <pre style={{ whiteSpace: 'pre-wrap' }}>
        {JSON.stringify(blok, null, 2)}
      </pre>
    </article>
  );
}
