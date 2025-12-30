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
        // Fallback to demo data with real YouTube video IDs
        const demoVideos = [
          { id: 'dQw4w9WgXcQ', title: 'Popular Short Video 1' },
          { id: 'jNQXAC9IVRw', title: 'Entertainment Short 2' },
          { id: '9bZkp7q19f0', title: 'Funny Short Video 3' },
          { id: 'kJQP7kiw5Fk', title: 'Music Short 4' },
          { id: 'fJ9rUzIMcZQ', title: 'Comedy Short 5' },
          { id: 'OPf0YbXqDm0', title: 'Action Short 6' },
          { id: 'dQw4w9WgXcQ', title: 'Trending Short 7' },
          { id: 'jNQXAC9IVRw', title: 'Viral Short 8' }
        ];
        setShorts(Array.from({ length: 20 }, (_, i) => {
          const demo = demoVideos[i % demoVideos.length];
          return {
            id: `demo_${i + 1}`,
            title: demo.title || `Short Video ${i + 1}`,
            thumbnail: `https://picsum.photos/400/600?random=${i + 300}`,
            viewCount: Math.floor(Math.random() * 1000000) + 10000,
            duration: `${Math.floor(Math.random() * 5) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
            videoId: demo.id,
            isYouTube: true
          };
        }));
      } finally {
        setLoading(false);
      }
    };

    loadShorts();
  }, []);

  const handlePlay = (short) => {
    if (short.videoId) {
      setSelectedVideo({
        videoId: short.videoId,
        title: short.title,
        isYouTube: true
      });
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
          <p>Loading shorts...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="shorts-page">
        <div className="page-header">
          <h1>Shorts</h1>
          <p>Quick entertainment in bite-sized videos</p>
        </div>
        <div className="shorts-grid">
          {shorts.map((short) => (
            <div key={short.id} className="short-card" onClick={() => handlePlay(short)}>
              <div className="short-card-image">
                <img src={short.thumbnail || short.image} alt={short.title} loading="lazy" />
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
                <p className="short-card-views">{(short.viewCount || short.views || 0).toLocaleString()} views</p>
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

