import React, { useState, useEffect } from 'react';
import ContentRow from '../components/home/ContentRow';
import './TVShowsPage.css';
import { fetchPopularTVShows, fetchTVByGenre, formatMoviesData } from '../services/tmdbApi';

const TVShowsPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const [popular, crime, scifi, docs] = await Promise.all([
          fetchPopularTVShows(),
          fetchTVByGenre(80), // Crime
          fetchTVByGenre(10765), // Sci-Fi & Fantasy
          fetchTVByGenre(99) // Documentaries
        ]);

        const [p1, p2, p3, p4] = await Promise.all([
          formatMoviesData(popular),
          formatMoviesData(crime),
          formatMoviesData(scifi),
          formatMoviesData(docs)
        ]);

        if (!mounted) return;

        setCategories([
          { title: 'Popular TV Shows', items: p1 },
          { title: 'Crime Series', items: p2 },
          { title: 'Sci-Fi Series', items: p3 },
          { title: 'Documentaries', items: p4 }
        ]);
      } catch (error) {
        console.error('Error loading TV shows:', error);
      } finally {
        setLoading(false);
      }
    };

    load();
    return () => (mounted = false);
  }, []);

  return (
    <div className="tv-shows-page">
      <div className="page-header">
        <h1>TV Shows</h1>
        <p>India-focused TV shows and series</p>
      </div>
      <div className="content-section">
        {loading ? (
          <p>Loading TV shows...</p>
        ) : (
          categories.map((category) => (
            <ContentRow key={category.title} title={category.title} items={category.items} />
          ))
        )}
      </div>
    </div>
  );
};

export default TVShowsPage;

