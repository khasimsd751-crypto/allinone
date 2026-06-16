import React from 'react';

export default function Landing() {
  return (
    <div className="landing">
      <div className="landing-hero">
        <h1>🌍 Country, State & City Manager</h1>
        <p>Manage your world's geographical hierarchy in one place</p>
      </div>

      <div className="landing-features">
        <div className="feature-card">
          <div className="feature-icon">🌐</div>
          <h3>Global Data</h3>
          <p>Explore 50+ countries with their states and cities from all over the world.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">✏️</div>
          <h3>Easy Management</h3>
          <p>Add, edit, and delete countries, states, and cities with a simple interface.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔗</div>
          <h3>Hierarchical</h3>
          <p>Maintain a clean hierarchical structure: Country → State → City.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">✅</div>
          <h3>Confirmation</h3>
          <p>Safe deletions with confirmation dialogs to prevent accidental data loss.</p>
        </div>
      </div>

      <div className="landing-stats">
        <div className="stat">
          <span className="stat-number">50+</span>
          <span className="stat-label">Countries</span>
        </div>
        <div className="stat">
          <span className="stat-number">300+</span>
          <span className="stat-label">States & Regions</span>
        </div>
        <div className="stat">
          <span className="stat-number">1000+</span>
          <span className="stat-label">Cities</span>
        </div>
      </div>

      <div className="landing-cta">
        <h2>Ready to explore?</h2>
        <p>Navigate to the Manager tab to start managing countries, states, and cities from around the world.</p>
      </div>
    </div>
  );
}
