// YouTube Data API Service
// Get your free API key from: https://console.cloud.google.com/apis/credentials
// Enable YouTube Data API v3 in Google Cloud Console

const YOUTUBE_API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY || 'demo_key';
const YOUTUBE_BASE_URL = 'https://www.googleapis.com/youtube/v3';

// Indian content queries for diverse videos
const getIndianQueries = () => [
  'bollywood songs', 'indian comedy', 'hindi music', 'indian dance',
  'bollywood trailer', 'indian food', 'hindi comedy', 'indian travel',
  'bollywood dance', 'indian culture', 'hindi songs', 'indian vlog',
  'bollywood movie', 'indian street food', 'hindi entertainment', 'indian festival'
];

// Fallback demo data with unique Indian content
const getDemoShorts = () => {
  const indianContent = [
    { title: 'Bollywood Dance Performance', category: 'Dance' },
    { title: 'Indian Street Food Recipe', category: 'Food' },
    { title: 'Hindi Comedy Sketch', category: 'Comedy' },
    { title: 'Indian Travel Vlog', category: 'Travel' },
    { title: 'Bollywood Song Cover', category: 'Music' },
    { title: 'Indian Festival Celebration', category: 'Culture' },
    { title: 'Hindi Movie Trailer', category: 'Entertainment' },
    { title: 'Indian Cooking Tutorial', category: 'Cooking' },
    { title: 'Bollywood Behind Scenes', category: 'Movies' },
    { title: 'Indian Classical Dance', category: 'Art' },
    { title: 'Hindi Stand-up Comedy', category: 'Comedy' },
    { title: 'Indian Wedding Highlights', category: 'Lifestyle' }
  ];
  
  return Array.from({ length: 20 }, (_, i) => {
    const content = indianContent[i % indianContent.length];
    const uniqueId = Date.now() + i;
    return {
      id: `indian_short_${uniqueId}`,
      title: `${content.title} ${i + 1}`,
      thumbnail: `https://picsum.photos/400/600?random=${uniqueId}`,
      channelTitle: `${content.category} India`,
      viewCount: Math.floor(Math.random() * 500000) + 50000,
      duration: `0:${String(Math.floor(Math.random() * 50) + 10).padStart(2, '0')}`,
      videoId: `demo_${uniqueId}`,
      isYouTube: false,
      category: content.category
    };
  });
};

export const fetchYouTubeShorts = async (maxResults = 20) => {
  try {
    if (YOUTUBE_API_KEY === 'demo_key') {
      return getDemoShorts();
    }
    
    // Get random Indian query for diverse content
    const queries = getIndianQueries();
    const randomQuery = queries[Math.floor(Math.random() * queries.length)];
    
    // Search for YouTube Shorts with Indian content
    const response = await fetch(
      `${YOUTUBE_BASE_URL}/search?part=snippet&type=video&videoDuration=short&maxResults=${maxResults * 2}&q=${encodeURIComponent(randomQuery)}&regionCode=IN&relevanceLanguage=hi&order=relevance&key=${YOUTUBE_API_KEY}`
    );
    const data = await response.json();
    
    if (data.items && data.items.length > 0) {
      // Get video details for duration
      const videoIds = data.items.map(item => item.id.videoId).join(',');
      const detailsResponse = await fetch(
        `${YOUTUBE_BASE_URL}/videos?part=contentDetails,statistics&id=${videoIds}&key=${YOUTUBE_API_KEY}`
      );
      const detailsData = await detailsResponse.json();
      
      const detailsMap = (detailsData.items || []).reduce((acc, it) => {
        acc[it.id] = it; return acc;
      }, {});

      // Filter to only include videos <= 60 seconds and shuffle for variety
      const filtered = data.items
        .map(item => {
          const details = detailsMap[item.id.videoId];
          const seconds = details ? parseDurationToSeconds(details.contentDetails.duration) : 999;
          return { item, details, seconds };
        })
        .filter(x => x.details && x.seconds <= 60)
        .sort(() => Math.random() - 0.5) // Shuffle for randomness
        .slice(0, maxResults);

      if (filtered.length === 0) return getDemoShorts();

      return filtered.map((x, index) => {
        const item = x.item;
        const details = x.details;
        const duration = parseDuration(details.contentDetails.duration);
        const viewCount = parseInt(details?.statistics?.viewCount || '0');

        return {
          id: `${item.id.videoId}_${Date.now()}_${index}`, // Unique ID
          title: item.snippet.title,
          thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.medium?.url || item.snippet.thumbnails.default.url,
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

export const fetchYouTubeVideos = async (query = 'bollywood entertainment', maxResults = 20) => {
  try {
    if (YOUTUBE_API_KEY === 'demo_key') {
      return getDemoShorts();
    }
    
    // Add Indian context to query
    const indianQuery = `${query} india hindi bollywood`;
    
    const response = await fetch(
      `${YOUTUBE_BASE_URL}/search?part=snippet&type=video&maxResults=${maxResults}&q=${encodeURIComponent(indianQuery)}&regionCode=IN&relevanceLanguage=hi&order=relevance&key=${YOUTUBE_API_KEY}`
    );
    const data = await response.json();
    
    if (data.items && data.items.length > 0) {
      const videoIds = data.items.map(item => item.id.videoId).join(',');
      const detailsResponse = await fetch(
        `${YOUTUBE_BASE_URL}/videos?part=contentDetails,statistics&id=${videoIds}&key=${YOUTUBE_API_KEY}`
      );
      const detailsData = await detailsResponse.json();
      
      // Shuffle results for variety
      const shuffledItems = data.items.sort(() => Math.random() - 0.5);
      
      return shuffledItems.map((item, index) => {
        const details = detailsData.items[index];
        const duration = parseDuration(details?.contentDetails?.duration || 'PT1M');
        const viewCount = parseInt(details?.statistics?.viewCount || '0');
        
        return {
          id: `${item.id.videoId}_${Date.now()}_${index}`, // Unique ID
          title: item.snippet.title,
          thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.medium?.url || item.snippet.thumbnails.default.url,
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
