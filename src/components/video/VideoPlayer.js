import React from 'react';
import './VideoPlayer.css';

const VideoPlayer = ({ videoId, title, isYouTube, onClose }) => {
  const handleDemoPlay = () => {
    alert(`Demo video: ${title}\nThis would play the actual video in production with proper API keys.`);
    onClose();
  };

  return (
    <div className="video-player-overlay" onClick={onClose}>
      <div className="video-player-container" onClick={(e) => e.stopPropagation()}>
        <div className="video-player-header">
          <h3>{title}</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="video-player-content">
          {isYouTube ? (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              title={title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="demo-video-placeholder">
              <div className="demo-video-icon">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
              <h4>{title}</h4>
              <p>Demo content - Add YouTube API key to play real videos</p>
              <button className="demo-play-btn" onClick={handleDemoPlay}>
                Play Demo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
