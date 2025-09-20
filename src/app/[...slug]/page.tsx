import { StoryblokStory } from '@storyblok/react/rsc';
import { storyblokInit, apiPlugin, getStoryblokApi } from '@storyblok/react/rsc';
import MediaItem from '../../components/MediaItem';

const components = {
  'Media Item': MediaItem,
};

storyblokInit({
  accessToken: process.env.STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
  components,
});

export default async function Page({ params }: { params: { slug?: string[] } }) {
  // Handle URL decoding properly
  let slug = 'home';
  
  if (params.slug && params.slug.length > 0) {
    // Join and decode the URL properly
    slug = decodeURIComponent(params.slug.join('/')).trim();
  }
  
  // If still getting weird characters, force it to 'home'
  if (slug.includes('%') || slug.startsWith(' ')) {
    slug = 'home';
  }
  
  const sbApi = getStoryblokApi();
  
  try {
    const { data } = await sbApi.get(`cdn/stories/${slug}`, { 
      version: 'published'
    });
    
    return <StoryblokStory story={data.story} />;
  } catch (error) {
    // If 'home' fails, try getting by ID directly
    if (slug === 'home') {
      try {
        const { data } = await sbApi.get('cdn/stories/93001586859964');
        return <StoryblokStory story={data.story} />;
      } catch (idError) {
        return (
          <div style={{ padding: '20px', backgroundColor: 'white', color: 'black' }}>
            <h1>Could not load story</h1>
            <p>Tried slug: "{slug}"</p>
            <p>Tried ID: 93001586859964</p>
            <pre>{JSON.stringify(error, null, 2)}</pre>
          </div>
        );
      }
    }
    
    return (
      <div style={{ padding: '20px', backgroundColor: 'white', color: 'black' }}>
        <h1>Story not found: "{slug}"</h1>
        <pre>{JSON.stringify(error, null, 2)}</pre>
      </div>
    );
  }
}
