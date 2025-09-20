// lib/storyblok.js (in project root, same level as src/)
import { storyblokInit, apiPlugin, getStoryblokApi as getApi } from '@storyblok/react/rsc';
import MediaItem from '../src/components/MediaItem';

const components = {
  media_item: MediaItem,
};

storyblokInit({
  accessToken: process.env.STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
  components,
  enableFallbackComponent: true,
});

export const getStoryblokApi = getApi;
