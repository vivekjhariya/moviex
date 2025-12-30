import React, { useRef, useState, useEffect } from 'react';
import VideoPlayer from '../video/VideoPlayer';
import './ContentRow.css';

const ContentRow = ({ title, items, isFirst = false }) => {
  const scrollRef = useRef(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [likedIds, setLikedIds] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('moviflex_mylist') || '[]');
    setLikedIds(stored.map(i => i.id));

    const handler = () => {
      const updated = JSON.parse(localStorage.getItem('moviflex_mylist') || '[]');
      setLikedIds(updated.map(i => i.id));
    };

    window.addEventListener('moviflex_mylist_updated', handler);
    return () => window.removeEventListener('moviflex_mylist_updated', handler);
  }, []);

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 300;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  const handlePlay = (item) => {
    if (item.videoId) {
      setSelectedVideo({
        videoId: item.videoId,
        title: item.title,
        isYouTube: item.isYouTube !== undefined ? item.isYouTube : true
      });
    }
  };

  const isLiked = (item) => likedIds.includes(item.id);

  const toggleLike = (item) => {
    const current = JSON.parse(localStorage.getItem('moviflex_mylist') || '[]');
    const exists = current.find(i => String(i.id) === String(item.id));
    let updated;
    if (exists) {
      updated = current.filter(i => String(i.id) !== String(item.id));
    } else {
      const payload = {
        id: item.id,
        title: item.title,
        image: item.image,
        videoId: item.videoId,
        type: item.type || 'movie',
        isYouTube: item.isYouTube || false
      };
      updated = [payload, ...current];
    }
    localStorage.setItem('moviflex_mylist', JSON.stringify(updated));
    setLikedIds(updated.map(i => i.id));
    window.dispatchEvent(new Event('moviflex_mylist_updated'));
  };

  return (
    <>
      <div className={`content-row ${isFirst ? 'first-row' : ''}`}>
        <div className="content-row-header">
          <h2 className="content-row-title">{title}</h2>
          <div className="content-row-controls">
            <button 
              className="scroll-btn left" 
              onClick={() => scroll('left')}
              aria-label="Scroll left"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
              </svg>
            </button>
            <button 
              className="scroll-btn right" 
              onClick={() => scroll('right')}
              aria-label="Scroll right"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
              </svg>
            </button>
          </div>
        </div>
        
        <div className="content-row-container" ref={scrollRef}>
          {items.map((item) => (
            <div key={item.id} className="content-card">
              <div className="content-card-image">
                <img src={item.image} alt={item.title} loading="lazy" />

                <button
                  className={`like-btn ${isLiked(item) ? 'liked' : ''}`}
                  onClick={(e) => { e.stopPropagation(); toggleLike(item); }}
                  aria-label="Add to My List"
                >
                  {isLiked(item) ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4c1.74 0 3.41 1 4.5 2.09C12.09 5 13.76 4 15.5 4 18 4 20 6 20 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12.1 8.64l-.1.1-.11-.1C10.14 6.6 7.4 6.5 6.07 7.83 4.73 9.17 4.75 11.8 6.09 13.14l5.9 5.9 5.9-5.9c1.34-1.34 1.36-3.97.02-5.31C16.6 6.5 13.86 6.6 12.1 8.64z"/>
                    </svg>
                  )}
                </button>

                <div className="content-card-overlay">
                  <button 
                    className="play-btn"
                    onClick={() => handlePlay(item)}
                  >
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </button>
                </div>
              </div>
              <div className="content-card-info">
                <h3 className="content-card-title">{item.title}</h3>
                {item.rating && (
                  <div className="content-rating">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                    {item.rating}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {selectedVideo && (
        <VideoPlayer
          videoId={selectedVideo.videoId}
          title={selectedVideo.title}
          isYouTube={selectedVideo.isYouTube}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </>
  );
};

export default ContentRow;

