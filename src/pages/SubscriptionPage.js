import React, { useState } from 'react';
import './SubscriptionPage.css';

const SubscriptionPage = () => {
  const [selectedPlan, setSelectedPlan] = useState('premium');

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: '₹499',
      period: '/month',
      features: [
        'HD Available',
        '1 Screen',
        'Watch on Phone or Tablet',
        'Download on 1 device',
        'Ad-free movies & shows'
      ],
      popular: false
    },
    {
      id: 'standard',
      name: 'Standard',
      price: '₹799',
      period: '/month',
      features: [
        'Full HD Available',
        '2 Screens',
        'Watch on Phone, Tablet, Computer, TV',
        'Download on 2 devices',
        'Ad-free movies & shows'
      ],
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '₹999',
      period: '/month',
      features: [
        'Ultra HD Available',
        '4 Screens',
        'Watch on Phone, Tablet, Computer, TV',
        'Download on 4 devices',
        'Ad-free movies & shows',
        'Spatial Audio',
        'Early Access to New Releases'
      ],
      popular: true
    }
  ];

  return (
    <div className="subscription-page">
      <div className="subscription-header">
        <h1>Choose Your Plan</h1>
        <p>Select the perfect plan for your entertainment needs</p>
      </div>

      <div className="plans-container">
        {plans.map((plan) => (
          <div 
            key={plan.id}
            className={`plan-card ${plan.popular ? 'popular' : ''} ${selectedPlan === plan.id ? 'selected' : ''}`}
            onClick={() => setSelectedPlan(plan.id)}
          >
            {plan.popular && (
              <div className="popular-badge">Most Popular</div>
            )}
            <div className="plan-header">
              <h2>{plan.name}</h2>
              <div className="plan-price">
                <span className="price">{plan.price}</span>
                <span className="period">{plan.period}</span>
              </div>
            </div>
            <ul className="plan-features">
              {plan.features.map((feature, index) => (
                <li key={index}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button 
              className={`plan-button ${selectedPlan === plan.id ? 'selected' : ''}`}
            >
              {selectedPlan === plan.id ? 'Current Plan' : 'Select Plan'}
            </button>
          </div>
        ))}
      </div>

      <div className="subscription-info">
        <h3>All Plans Include</h3>
        <div className="info-grid">
          <div className="info-item">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <span>Unlimited movies & TV shows</span>
          </div>
          <div className="info-item">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <span>Cancel anytime</span>
          </div>
          <div className="info-item">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <span>No commitments</span>
          </div>
          <div className="info-item">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <span>First month free trial</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPage;

