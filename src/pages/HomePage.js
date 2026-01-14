import React, { useState, useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import ContentRow from '../components/home/ContentRow';
import './HomePage.css';

const HomePage = () => {
  const [contentRows, setContentRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      try {
        // Demo data with better structure
        const demoContent = [
          {
            title: 'Trending Now',
            category: 'trending',
            items: Array.from({ length: 12 }, (_, i) => ({
              id: i + 1,
              title: `Trending Movie ${i + 1}`,
              image: `https://picsum.photos/300/450?random=${i + 100}`,
              type: 'movie',
              rating: (Math.random() * 4 + 6).toFixed(1),
              year: 2024,
              genre: ['Action', 'Drama'][Math.floor(Math.random() * 2)]
            }))
          },
          {
            title: 'Popular Movies',
            category: 'popular',
            items: Array.from({ length: 12 }, (_, i) => ({
              id: i + 20,
              title: `Popular Movie ${i + 1}`,
              image: `https://picsum.photos/300/450?random=${i + 200}`,
              type: 'movie',
              rating: (Math.random() * 4 + 6).toFixed(1),
              year: 2024,
              genre: ['Thriller', 'Comedy'][Math.floor(Math.random() * 2)]
            }))
          },
          {
            title: 'Top Rated TV Shows',
            category: 'tv-shows',
            items: Array.from({ length: 12 }, (_, i) => ({
              id: i + 40,
              title: `TV Show ${i + 1}`,
              image: `https://picsum.photos/300/450?random=${i + 300}`,
              type: 'tv',
              rating: (Math.random() * 4 + 6).toFixed(1),
              year: 2024,
              genre: ['Drama', 'Sci-Fi'][Math.floor(Math.random() * 2)]
            }))
          },
          {
            title: 'Action & Adventure',
            category: 'action',
            items: Array.from({ length: 12 }, (_, i) => ({
              id: i + 60,
              title: `Action Movie ${i + 1}`,
              image: `https://picsum.photos/300/450?random=${i + 400}`,
              type: 'movie',
              rating: (Math.random() * 4 + 6).toFixed(1),
              year: 2024,
              genre: 'Action'
            }))
          }
        ];

        setContentRows(demoContent);
      } catch (error) {
        console.error('Error loading content:', error);
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, []);

  if (loading) {
    return (
      <div className="home-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading amazing content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page fade-in">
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
