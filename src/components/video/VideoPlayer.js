import React, { useState } from 'react';
import './VideoPlayer.css';

const VideoPlayer = ({ videoId, title, onClose, isYouTube = false }) => {
  const [loading, setLoading] = useState(true);

  const embedUrl = isYouTube 
    ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`
    : videoId;

  return (
    <div className="video-player-overlay" onClick={onClose}>
      <div className="video-player-container" onClick={(e) => e.stopPropagation()}>
        <button className="video-close-btn" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
        <div className="video-wrapper">
          {loading && (
            <div className="video-loading">
              <div className="spinner"></div>
              <p>Loading video...</p>
            </div>
          )}
          <iframe
            src={embedUrl}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onLoad={() => setLoading(false)}
            className="video-iframe"
          ></iframe>
        </div>
        <h3 className="video-title">{title}</h3>
      </div>
    </div>
  );
};

export default VideoPlayer;

