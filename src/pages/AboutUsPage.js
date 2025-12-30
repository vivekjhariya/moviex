import React from 'react';
import './AboutUsPage.css';

const AboutUsPage = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About Moviflex</h1>
        <p>Your Ultimate Streaming Experience</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>Our Story</h2>
          <p>
            Moviflex was founded with a simple mission: to bring the best entertainment 
            experience to audiences worldwide. We believe that great stories deserve to be 
            told, and we're committed to providing a platform where creativity thrives and 
            viewers can discover their next favorite show or movie.
          </p>
          <p>
            Since our launch, we've grown into a global streaming platform, offering thousands 
            of hours of premium content across multiple genres. From blockbuster movies to 
            original series, we curate content that entertains, inspires, and connects people.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            To revolutionize the way people consume entertainment by providing unlimited access 
            to premium content, personalized recommendations, and an immersive viewing experience 
            that adapts to your preferences.
          </p>
        </section>

        <section className="about-section">
          <h2>What We Offer</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎬</div>
              <h3>Unlimited Content</h3>
              <p>Access thousands of movies and TV shows</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Watch Anywhere</h3>
              <p>Stream on any device, anytime, anywhere</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Personalized</h3>
              <p>AI-powered recommendations just for you</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>High Quality</h3>
              <p>4K Ultra HD streaming available</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Our Values</h2>
          <ul className="values-list">
            <li><strong>Innovation:</strong> Constantly pushing boundaries in streaming technology</li>
            <li><strong>Quality:</strong> Curating only the best content for our viewers</li>
            <li><strong>Accessibility:</strong> Making premium entertainment available to everyone</li>
            <li><strong>Community:</strong> Building a platform that connects viewers worldwide</li>
          </ul>
        </section>

        <section className="about-section built-by">
          <h2>Built By</h2>
          <div className="built-by-grid">
            <div className="built-card">
              <h3>Vivek Jhariya</h3>
              <p className="built-role">Frontend & Project</p>
              <p className="built-contact">Mobile: <a href="tel:+916261964512">+91 62619 64512</a></p>
              <p className="built-contact">Email: <a href="mailto:vivekjhariya241@gmail.com">vivekjhariya241@gmail.com</a></p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUsPage;

