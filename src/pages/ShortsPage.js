import React, { useState, useEffect } from 'react';
import VideoPlayer from '../components/video/VideoPlayer';
import { fetchYouTubeShorts } from '../services/youtubeApi';
import './ShortsPage.css';

const ShortsPage = () => {
  const [shorts, setShorts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const loadShorts = async () => {
      try {
        const data = await fetchYouTubeShorts(20);
        setShorts(data);
      } catch (error) {
        console.error('Error loading shorts:', error);
      } finally {
        setLoading(false);
      }
    };

    loadShorts();
  }, []);

  const handlePlay = (short) => {
    setSelectedVideo({
      videoId: short.videoId,
      title: short.title,
      isYouTube: short.isYouTube
    });
  };

  const refreshContent = async () => {
    setLoading(true);
    try {
      const data = await fetchYouTubeShorts(20);
      setShorts(data);
    } catch (error) {
      console.error('Error refreshing shorts:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="shorts-page">
        <div className="page-header">
          <h1>Shorts</h1>
          <p>Quick entertainment in bite-sized videos</p>
        </div>
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading Indian content...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="shorts-page">
        <div className="page-header">
          <h1>Shorts</h1>
          <p>Quick entertainment in bite-sized videos from India</p>
          <button className="refresh-btn" onClick={refreshContent}>
            🔄 Refresh Content
          </button>
        </div>
        <div className="shorts-grid">
          {shorts.map((short) => (
            <div key={short.id} className="short-card" onClick={() => handlePlay(short)}>
              <div className="short-card-image">
                <img 
                  src={short.thumbnail} 
                  alt={short.title} 
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = `https://picsum.photos/400/600?random=${Math.random()}`;
                  }}
                />
                <div className="short-duration">{short.duration}</div>
                <div className="short-card-overlay">
                  <button className="play-btn">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </button>
                </div>
              </div>
              <div className="short-card-info">
                <h3 className="short-card-title">{short.title}</h3>
                <p className="short-card-channel">{short.channelTitle}</p>
                <p className="short-card-views">{(short.viewCount || 0).toLocaleString()} views</p>
                {short.category && <span className="short-category">{short.category}</span>}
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

export default ShortsPage;
