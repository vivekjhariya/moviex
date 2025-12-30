import React, { useState } from 'react';
import './WatchHistoryPage.css';

const WatchHistoryPage = () => {
  const [filter, setFilter] = useState('all');

  // Fake watch history data
  const watchHistory = [
    {
      id: 1,
      title: 'The Dark Knight',
      type: 'Movie',
      image: 'https://picsum.photos/200/300?random=1',
      watchedDate: '2024-12-28',
      progress: 100,
      duration: '2h 32m'
    },
    {
      id: 2,
      title: 'Stranger Things',
      type: 'TV Show',
      image: 'https://picsum.photos/200/300?random=2',
      watchedDate: '2024-12-27',
      progress: 75,
      episode: 'S4 E8',
      duration: '1h 15m'
    },
    {
      id: 3,
      title: 'Inception',
      type: 'Movie',
      image: 'https://picsum.photos/200/300?random=3',
      watchedDate: '2024-12-26',
      progress: 100,
      duration: '2h 28m'
    },
    {
      id: 4,
      title: 'The Crown',
      type: 'TV Show',
      image: 'https://picsum.photos/200/300?random=4',
      watchedDate: '2024-12-25',
      progress: 45,
      episode: 'S3 E5',
      duration: '58m'
    },
    {
      id: 5,
      title: 'Interstellar',
      type: 'Movie',
      image: 'https://picsum.photos/200/300?random=5',
      watchedDate: '2024-12-24',
      progress: 100,
      duration: '2h 49m'
    },
    {
      id: 6,
      title: 'Breaking Bad',
      type: 'TV Show',
      image: 'https://picsum.photos/200/300?random=6',
      watchedDate: '2024-12-23',
      progress: 90,
      episode: 'S5 E12',
      duration: '47m'
    },
    {
      id: 7,
      title: 'The Matrix',
      type: 'Movie',
      image: 'https://picsum.photos/200/300?random=7',
      watchedDate: '2024-12-22',
      progress: 100,
      duration: '2h 16m'
    },
    {
      id: 8,
      title: 'Game of Thrones',
      type: 'TV Show',
      image: 'https://picsum.photos/200/300?random=8',
      watchedDate: '2024-12-21',
      progress: 60,
      episode: 'S7 E3',
      duration: '1h 2m'
    }
  ];

  const filteredHistory = filter === 'all' 
    ? watchHistory 
    : watchHistory.filter(item => item.type.toLowerCase() === filter.toLowerCase());

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="watch-history-page">
      <div className="history-header">
        <h1>Watch History</h1>
        <p>Your viewing activity and progress</p>
      </div>

      <div className="history-filters">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={filter === 'movie' ? 'active' : ''}
          onClick={() => setFilter('movie')}
        >
          Movies
        </button>
        <button 
          className={filter === 'tv show' ? 'active' : ''}
          onClick={() => setFilter('tv show')}
        >
          TV Shows
        </button>
      </div>

      <div className="history-grid">
        {filteredHistory.map((item) => (
          <div key={item.id} className="history-card">
            <div className="history-image">
              <img src={item.image} alt={item.title} />
              <div className="history-overlay">
                <button className="play-btn">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </button>
              </div>
              {item.progress < 100 && (
                <div className="progress-badge">
                  {item.progress}%
                </div>
              )}
              {item.progress === 100 && (
                <div className="completed-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
              )}
            </div>
            <div className="history-info">
              <div className="history-type">{item.type}</div>
              <h3>{item.title}</h3>
              {item.episode && <p className="episode">{item.episode}</p>}
              <p className="date">Watched on {formatDate(item.watchedDate)}</p>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${item.progress}%` }}
                ></div>
              </div>
              <p className="duration">{item.duration}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredHistory.length === 0 && (
        <div className="empty-state">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <h3>No history found</h3>
          <p>Start watching to see your history here</p>
        </div>
      )}
    </div>
  );
};

export default WatchHistoryPage;

