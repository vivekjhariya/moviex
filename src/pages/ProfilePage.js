import React, { useState } from 'react';
import './ProfilePage.css';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('account');

  const userData = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'JD',
    memberSince: 'January 2023',
    plan: 'Premium',
    language: 'English',
    maturityLevel: 'All Maturity Ratings'
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar-large">
          {userData.avatar}
        </div>
        <div className="profile-info">
          <h1>{userData.name}</h1>
          <p className="profile-email">{userData.email}</p>
          <p className="profile-member">Member since {userData.memberSince}</p>
        </div>
      </div>

      <div className="profile-tabs">
        <button 
          className={activeTab === 'account' ? 'active' : ''}
          onClick={() => setActiveTab('account')}
        >
          Account
        </button>
        <button 
          className={activeTab === 'settings' ? 'active' : ''}
          onClick={() => setActiveTab('settings')}
        >
          Settings
        </button>
        <button 
          className={activeTab === 'privacy' ? 'active' : ''}
          onClick={() => setActiveTab('privacy')}
        >
          Privacy
        </button>
      </div>

      <div className="profile-content">
        {activeTab === 'account' && (
          <div className="profile-section">
            <h2>Account Information</h2>
            <div className="info-card">
              <div className="info-item">
                <label>Current Plan</label>
                <div className="plan-badge premium">{userData.plan}</div>
                <a href="/subscription" className="change-plan-link">Change Plan</a>
              </div>
              <div className="info-item">
                <label>Email</label>
                <p>{userData.email}</p>
                <button className="edit-btn">Change Email</button>
              </div>
              <div className="info-item">
                <label>Password</label>
                <p>••••••••</p>
                <button className="edit-btn">Change Password</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="profile-section">
            <h2>Preferences</h2>
            <div className="info-card">
              <div className="info-item">
                <label>Language</label>
                <select className="settings-select">
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Spanish</option>
                  <option>French</option>
                </select>
              </div>
              <div className="info-item">
                <label>Maturity Level</label>
                <select className="settings-select">
                  <option>All Maturity Ratings</option>
                  <option>For Kids</option>
                  <option>Teen</option>
                  <option>Adult</option>
                </select>
              </div>
              <div className="info-item">
                <label>Autoplay</label>
                <div className="toggle-switch">
                  <input type="checkbox" id="autoplay" defaultChecked />
                  <label htmlFor="autoplay">Autoplay next episode</label>
                </div>
              </div>
              <div className="info-item">
                <label>Notifications</label>
                <div className="toggle-switch">
                  <input type="checkbox" id="notifications" defaultChecked />
                  <label htmlFor="notifications">Email notifications</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="profile-section">
            <h2>Privacy & Security</h2>
            <div className="info-card">
              <div className="info-item">
                <label>Viewing Activity</label>
                <p>Manage your viewing history and activity</p>
                <a href="/watch-history" className="view-link">View History</a>
              </div>
              <div className="info-item">
                <label>Download History</label>
                <p>View and manage your downloaded content</p>
                <button className="edit-btn">Manage Downloads</button>
              </div>
              <div className="info-item">
                <label>Data & Privacy</label>
                <p>Control how we use your data</p>
                <a href="/privacy" className="view-link">Privacy Policy</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;

