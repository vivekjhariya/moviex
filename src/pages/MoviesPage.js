import React, { useState, useEffect } from 'react';
import ContentRow from '../components/home/ContentRow';
import './MoviesPage.css';
import { fetchTrendingMovies, fetchPopularMovies, fetchTopRatedMovies, fetchMoviesByGenre, formatMoviesData } from '../services/tmdbApi';

const MoviesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const [trending, popular, topRated, action] = await Promise.all([
          fetchTrendingMovies(),
          fetchPopularMovies(),
          fetchTopRatedMovies(),
          fetchMoviesByGenre(28) // Action genre id
        ]);

        const [t1, t2, t3, t4] = await Promise.all([
          formatMoviesData(trending),
          formatMoviesData(popular),
          formatMoviesData(topRated),
          formatMoviesData(action)
        ]);

        if (!mounted) return;

        setCategories([
          { title: 'Trending Now', items: t1 },
          { title: 'Popular in India', items: t2 },
          { title: 'Top Rated', items: t3 },
          { title: 'Action Movies', items: t4 }
        ]);
      } catch (error) {
        console.error('Error loading movies:', error);
      } finally {
        setLoading(false);
      }
    };

    load();
    return () => (mounted = false);
  }, []);

  return (
    <div className="movies-page">
      <div className="page-header">
        <h1>Movies</h1>
        <p>Explore India-focused content across movies</p>
      </div>
      <div className="content-section">
        {loading ? (
          <p>Loading movies...</p>
        ) : (
          categories.map((category) => (
            <ContentRow key={category.title} title={category.title} items={category.items} />
          ))
        )}
      </div>
    </div>
  );
};

export default MoviesPage;

