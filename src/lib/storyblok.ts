// lib/storyblok.js
import { storyblokInit, apiPlugin } from '@storyblok/react/rsc';
import MediaItem from '../components/MediaItem';

const components = {
  media_item: MediaItem,
};

storyblokInit({
  accessToken: process.env.STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
  components,
});

export { getStoryblokApi } from '@storyblok/react/rsc';
