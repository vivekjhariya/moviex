import React from 'react';
import './CareersPage.css';

const CareersPage = () => {
  const openPositions = [
    {
      title: 'Senior Frontend Developer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time'
    },
    {
      title: 'Content Curator',
      department: 'Content',
      location: 'Mumbai, India',
      type: 'Full-time'
    },
    {
      title: 'UX Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-time'
    },
    {
      title: 'Data Engineer',
      department: 'Engineering',
      location: 'Bangalore, India',
      type: 'Full-time'
    },
    {
      title: 'Marketing Manager',
      department: 'Marketing',
      location: 'Delhi, India',
      type: 'Full-time'
    }
  ];

  return (
    <div className="careers-page">
      <div className="careers-hero">
        <h1>Join Our Team</h1>
        <p>Build the future of streaming entertainment</p>
      </div>

      <div className="careers-content">
        <section className="careers-section">
          <h2>Why Work at Moviflex?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">💼</div>
              <h3>Competitive Salary</h3>
              <p>We offer industry-leading compensation packages</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🏠</div>
              <h3>Remote Friendly</h3>
              <p>Work from anywhere in the world</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">📚</div>
              <h3>Learning & Growth</h3>
              <p>Continuous learning opportunities</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🎯</div>
              <h3>Impact</h3>
              <p>Your work reaches millions of users</p>
            </div>
          </div>
        </section>

        <section className="careers-section">
          <h2>Open Positions</h2>
          <div className="positions-list">
            {openPositions.map((position, index) => (
              <div key={index} className="position-card">
                <div className="position-header">
                  <h3>{position.title}</h3>
                  <div className="position-badges">
                    <span className="badge">{position.department}</span>
                    <span className="badge">{position.location}</span>
                    <span className="badge">{position.type}</span>
                  </div>
                </div>
                <button className="apply-btn">Apply Now</button>
              </div>
            ))}
          </div>
        </section>

        <section className="careers-section">
          <h2>Our Culture</h2>
          <p>
            At Moviflex, we foster a culture of innovation, collaboration, and excellence. 
            We believe in empowering our team members to do their best work while maintaining 
            a healthy work-life balance. Our diverse team brings together talent from around 
            the world to create something extraordinary.
          </p>
        </section>
      </div>
    </div>
  );
};

export default CareersPage;

