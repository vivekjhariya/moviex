// YouTube Data API Service
// Get your free API key from: https://console.cloud.google.com/apis/credentials
// Enable YouTube Data API v3 in Google Cloud Console

const YOUTUBE_API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY || 'demo_key';
const YOUTUBE_BASE_URL = 'https://www.googleapis.com/youtube/v3';

// Fallback demo data for shorts with real YouTube video IDs
const getDemoShorts = () => {
  const demoVideos = [
    { id: 'dQw4w9WgXcQ', title: 'Popular Short Video 1' },
    { id: 'jNQXAC9IVRw', title: 'Entertainment Short 2' },
    { id: '9bZkp7q19f0', title: 'Funny Short Video 3' },
    { id: 'kJQP7kiw5Fk', title: 'Music Short 4' },
    { id: 'fJ9rUzIMcZQ', title: 'Comedy Short 5' },
    { id: 'OPf0YbXqDm0', title: 'Action Short 6' },
    { id: 'dQw4w9WgXcQ', title: 'Trending Short 7' },
    { id: 'jNQXAC9IVRw', title: 'Viral Short 8' }
  ];
  
  return Array.from({ length: 20 }, (_, i) => {
    const demo = demoVideos[i % demoVideos.length];
    return {
      id: `short_${i + 1}`,
      title: demo.title || `Short Video ${i + 1}`,
      thumbnail: `https://picsum.photos/400/600?random=${i + 300}`,
      channelTitle: 'Moviflex Shorts',
      viewCount: Math.floor(Math.random() * 1000000) + 10000,
      duration: `${Math.floor(Math.random() * 5) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      videoId: demo.id,
      isYouTube: true
    };
  });
};

export const fetchYouTubeShorts = async (maxResults = 20) => {
  try {
    if (YOUTUBE_API_KEY === 'demo_key') {
      return getDemoShorts();
    }
    
    // Search for YouTube Shorts (videos under 60 seconds), prefer India and Hindi
    const response = await fetch(
      `${YOUTUBE_BASE_URL}/search?part=snippet&type=video&videoDuration=short&maxResults=${maxResults * 2}&q=shorts&regionCode=IN&relevanceLanguage=hi&key=${YOUTUBE_API_KEY}`
    );
    const data = await response.json();
    
    if (data.items) {
      // Get video details for duration
      const videoIds = data.items.map(item => item.id.videoId).join(',');
      const detailsResponse = await fetch(
        `${YOUTUBE_BASE_URL}/videos?part=contentDetails,statistics&id=${videoIds}&key=${YOUTUBE_API_KEY}`
      );
      const detailsData = await detailsResponse.json();
      
      const detailsMap = (detailsData.items || []).reduce((acc, it) => {
        acc[it.id] = it; return acc;
      }, {});

      // Filter to only include videos <= 30 seconds
      const filtered = data.items
        .map(item => {
          const details = detailsMap[item.id.videoId];
          const seconds = details ? parseDurationToSeconds(details.contentDetails.duration) : 999;
          return { item, details, seconds };
        })
        .filter(x => x.details && x.seconds <= 30)
        .slice(0, maxResults);

      if (filtered.length === 0) return getDemoShorts();

      return filtered.map(x => {
        const item = x.item;
        const details = x.details;
        const duration = parseDuration(details.contentDetails.duration);
        const viewCount = parseInt(details?.statistics?.viewCount || '0');

        return {
          id: item.id.videoId,
          title: item.snippet.title,
          thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.default.url,
          channelTitle: item.snippet.channelTitle,
          viewCount: viewCount,
          duration: duration,
          videoId: item.id.videoId,
          description: item.snippet.description,
          isYouTube: true
        };
      });
    }
    
    return getDemoShorts();
  } catch (error) {
    console.error('Error fetching YouTube shorts:', error);
    return getDemoShorts();
  }
};

export const fetchYouTubeVideos = async (query = 'entertainment', maxResults = 20) => {
  try {
    if (YOUTUBE_API_KEY === 'demo_key') {
      return getDemoShorts();
    }
    
    const response = await fetch(
      `${YOUTUBE_BASE_URL}/search?part=snippet&type=video&maxResults=${maxResults}&q=${encodeURIComponent(query)}&key=${YOUTUBE_API_KEY}`
    );
    const data = await response.json();
    
    if (data.items) {
      const videoIds = data.items.map(item => item.id.videoId).join(',');
      const detailsResponse = await fetch(
        `${YOUTUBE_BASE_URL}/videos?part=contentDetails,statistics&id=${videoIds}&key=${YOUTUBE_API_KEY}`
      );
      const detailsData = await detailsResponse.json();
      
      return data.items.map((item, index) => {
        const details = detailsData.items[index];
        const duration = parseDuration(details?.contentDetails?.duration || 'PT1M');
        const viewCount = parseInt(details?.statistics?.viewCount || '0');
        
        return {
          id: item.id.videoId,
          title: item.snippet.title,
          thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.default.url,
          channelTitle: item.snippet.channelTitle,
          viewCount: viewCount,
          duration: duration,
          videoId: item.id.videoId,
          description: item.snippet.description,
          isYouTube: true
        };
      });
    }
    
    return getDemoShorts();
  } catch (error) {
    console.error('Error fetching YouTube videos:', error);
    return getDemoShorts();
  }
};

// Parse YouTube duration format (PT1M30S) to MM:SS
const parseDuration = (duration) => {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return '0:00';
  
  const hours = parseInt(match[1] || 0);
  const minutes = parseInt(match[2] || 0);
  const seconds = parseInt(match[3] || 0);
  
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
};

// Convert ISO 8601 duration (PT1M30S) to total seconds
const parseDurationToSeconds = (duration) => {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  const hours = parseInt(match[1] || 0);
  const minutes = parseInt(match[2] || 0);
  const seconds = parseInt(match[3] || 0);
  return hours * 3600 + minutes * 60 + seconds;
};

export const getYouTubeEmbedUrl = (videoId) => {
  return `https://www.youtube.com/embed/${videoId}`;
};

export const getYouTubeWatchUrl = (videoId) => {
  return `https://www.youtube.com/watch?v=${videoId}`;
};

