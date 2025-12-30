// TMDB API Service
// Get your free API key from: https://www.themoviedb.org/settings/api

const TMDB_API_KEY = process.env.REACT_APP_TMDB_API_KEY || 'demo_key';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// Fallback demo data if API key is not set
const getDemoMovies = () => {
  // Demo YouTube video IDs for trailers
  const demoTrailers = [
    'dQw4w9WgXcQ', 'jNQXAC9IVRw', '9bZkp7q19f0', 'kJQP7kiw5Fk', 'fJ9rUzIMcZQ',
    'OPf0YbXqDm0', 'kJQP7kiw5Fk', '9bZkp7q19f0', 'dQw4w9WgXcQ', 'jNQXAC9IVRw'
  ];
  
  return Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    title: `Movie ${i + 1}`,
    poster_path: `https://picsum.photos/300/450?random=${i + 1}`,
    backdrop_path: `https://picsum.photos/1920/1080?random=${i + 1}`,
    overview: 'A great movie description here...',
    vote_average: (Math.random() * 4 + 6).toFixed(1),
    release_date: '2024-01-01',
    trailer_key: demoTrailers[i % demoTrailers.length] // Demo trailer ID
  }));
};

export const fetchTrendingMovies = async () => {
  try {
    if (TMDB_API_KEY === 'demo_key') {
      return getDemoMovies();
    }
    
    const response = await fetch(
      `${TMDB_BASE_URL}/trending/movie/day?api_key=${TMDB_API_KEY}&language=hi-IN&region=IN`
    );
    const data = await response.json();
    return data.results || getDemoMovies();
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    return getDemoMovies();
  }
};

export const fetchPopularMovies = async () => {
  try {
    if (TMDB_API_KEY === 'demo_key') {
      return getDemoMovies();
    }
    
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=hi-IN&region=IN`
    );
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    return getDemoMovies();
  }
};

export const fetchTopRatedMovies = async () => {
  try {
    if (TMDB_API_KEY === 'demo_key') {
      return getDemoMovies();
    }
    
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}&language=hi-IN&region=IN`
    );
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching top rated movies:', error);
    return getDemoMovies();
  }
};

export const fetchMoviesByGenre = async (genreId) => {
  try {
    if (TMDB_API_KEY === 'demo_key') {
      return getDemoMovies();
    }
    
    const response = await fetch(
      `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genreId}&language=hi-IN&region=IN&with_origin_country=IN`
    );
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching movies by genre:', error);
    return getDemoMovies();
  }
};

export const fetchPopularTVShows = async () => {
  try {
    if (TMDB_API_KEY === 'demo_key') {
      return getDemoMovies();
    }
    
    const response = await fetch(
      `${TMDB_BASE_URL}/tv/popular?api_key=${TMDB_API_KEY}&language=hi-IN&region=IN`
    );
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching popular TV shows:', error);
    return getDemoMovies();
  }
};

// Fetch TV shows by genre (India focused)
export const fetchTVByGenre = async (genreId) => {
  try {
    if (TMDB_API_KEY === 'demo_key') return getDemoMovies();

    const response = await fetch(
      `${TMDB_BASE_URL}/discover/tv?api_key=${TMDB_API_KEY}&with_genres=${genreId}&language=hi-IN&region=IN&with_origin_country=IN`
    );
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching TV by genre:', error);
    return getDemoMovies();
  }
};

export const getImageUrl = (path) => {
  if (!path) return 'https://via.placeholder.com/300x450?text=No+Image';
  if (path.startsWith('http')) return path;
  return `${TMDB_IMAGE_BASE_URL}${path}`;
};

// Fetch movie trailer from TMDB
export const fetchMovieTrailer = async (movieId, isTV = false) => {
  try {
    if (TMDB_API_KEY === 'demo_key') {
      return null;
    }
    
    const endpoint = isTV 
      ? `${TMDB_BASE_URL}/tv/${movieId}/videos?api_key=${TMDB_API_KEY}`
      : `${TMDB_BASE_URL}/movie/${movieId}/videos?api_key=${TMDB_API_KEY}`;
    
    const response = await fetch(endpoint);
    const data = await response.json();
    
    // Find YouTube trailer
    const trailer = data.results?.find(
      video => video.site === 'YouTube' && (video.type === 'Trailer' || video.type === 'Teaser')
    );
    
    return trailer?.key || null;
  } catch (error) {
    console.error('Error fetching trailer:', error);
    return null;
  }
};

// Format movie data with trailer
export const formatMovieData = async (movie) => {
  // Check if demo data with trailer_key
  if (movie.trailer_key) {
    return {
      id: movie.id,
      title: movie.title || movie.name || `Movie ${movie.id}`,
      image: movie.poster_path?.startsWith('http') ? movie.poster_path : `https://picsum.photos/300/450?random=${movie.id}`,
      backdrop: movie.backdrop_path?.startsWith('http') ? movie.backdrop_path : `https://picsum.photos/1920/1080?random=${movie.id}`,
      overview: movie.overview || 'A great movie description here...',
      rating: movie.vote_average ? parseFloat(movie.vote_average).toFixed(1) : null,
      releaseDate: movie.release_date || '2024-01-01',
      type: movie.title ? 'movie' : 'tv',
      videoId: movie.trailer_key,
      isYouTube: true
    };
  }
  
  // Fetch trailer for real TMDB data
  const trailerKey = await fetchMovieTrailer(movie.id, !movie.title);
  
  return {
    id: movie.id,
    title: movie.title || movie.name,
    image: getImageUrl(movie.poster_path),
    backdrop: getImageUrl(movie.backdrop_path),
    overview: movie.overview,
    rating: movie.vote_average ? parseFloat(movie.vote_average).toFixed(1) : null,
    releaseDate: movie.release_date || movie.first_air_date,
    type: movie.title ? 'movie' : 'tv',
    videoId: trailerKey, // YouTube video ID for trailer
    isYouTube: !!trailerKey
  };
};

// Batch format movies (for better performance)
export const formatMoviesData = async (movies) => {
  return Promise.all(movies.map(movie => formatMovieData(movie)));
};

