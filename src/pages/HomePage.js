import React, { useState, useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import ContentRow from '../components/home/ContentRow';
import { 
  fetchTrendingMovies, 
  fetchPopularMovies, 
  fetchTopRatedMovies,
  fetchMoviesByGenre,
  fetchPopularTVShows,
  formatMoviesData
} from '../services/tmdbApi';
import './HomePage.css';

const HomePage = () => {
  const [contentRows, setContentRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      try {
        const [trending, popular, topRated, action, tvShows, comedy] = await Promise.all([
          fetchTrendingMovies(),
          fetchPopularMovies(),
          fetchTopRatedMovies(),
          fetchMoviesByGenre(28), // Action genre ID
          fetchPopularTVShows(),
          fetchMoviesByGenre(35) // Comedy genre ID
        ]);

        // Format all movies with trailers
        const [formattedTrending, formattedPopular, formattedTopRated, formattedAction, formattedTV, formattedComedy] = await Promise.all([
          formatMoviesData(trending.slice(0, 20)),
          formatMoviesData(popular.slice(0, 20)),
          formatMoviesData(topRated.slice(0, 20)),
          formatMoviesData(action.slice(0, 20)),
          formatMoviesData(tvShows.slice(0, 20)),
          formatMoviesData(comedy.slice(0, 20))
        ]);

        setContentRows([
          {
            title: 'Trending Now',
            category: 'trending',
            items: formattedTrending
          },
          {
            title: 'Popular Movies',
            category: 'popular',
            items: formattedPopular
          },
          {
            title: 'Top Rated',
            category: 'top-rated',
            items: formattedTopRated
          },
          {
            title: 'Action & Adventure',
            category: 'action',
            items: formattedAction
          },
          {
            title: 'Popular TV Shows',
            category: 'tv',
            items: formattedTV
          },
          {
            title: 'Comedy Specials',
            category: 'comedy',
            items: formattedComedy
          }
        ]);
      } catch (error) {
        console.error('Error loading content:', error);
        // Fallback to demo data with video IDs
        const demoTrailers = ['dQw4w9WgXcQ', 'jNQXAC9IVRw', '9bZkp7q19f0', 'kJQP7kiw5Fk', 'fJ9rUzIMcZQ'];
        setContentRows([
          {
            title: 'Trending Now',
            category: 'trending',
            items: Array.from({ length: 10 }, (_, i) => ({
              id: i + 1,
              title: `Trending Movie ${i + 1}`,
              image: `https://picsum.photos/300/450?random=${i + 1}`,
              type: 'movie',
              videoId: demoTrailers[i % demoTrailers.length],
              isYouTube: true,
              rating: (Math.random() * 4 + 6).toFixed(1)
            }))
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, []);

  if (loading) {
    return (
      <div className="home-page">
        <HeroSection />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading amazing content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <HeroSection />
      <div className="content-section">
        {contentRows.map((row, index) => (
          <ContentRow
            key={row.category}
            title={row.title}
            items={row.items}
            isFirst={index === 0}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;

