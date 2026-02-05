/**
 * Components for gating content based on sponsor status
 */

import React from 'react';
import { useSponsorStatus } from './sponsor-status-hook';

const SPONSORS_URL = 'https://github.com/sponsors/YOUR_GITHUB_USERNAME';

function SponsorGate({ onRefresh }) {
  return (
    <div className="sponsor-gate">
      <h2>This feature is for GitHub Sponsors</h2>
      <p>
        Support this project by becoming a GitHub Sponsor to unlock this feature.
        GitHub handles all payment processing securely.
      </p>
      <div className="gate-actions">
        <a 
          href={SPONSORS_URL} 
          target="_blank" 
          rel="noopener noreferrer"
          className="sponsor-button"
        >
          Sponsor on GitHub
        </a>
        <button onClick={onRefresh} className="refresh-button">
          Already sponsored? Refresh status
        </button>
      </div>
    </div>
  );
}

/**
 * Wrapper component that shows content only to sponsors
 */
export function SponsorGateWrapper({ children }) {
  const { isSponsor, loading, refresh } = useSponsorStatus();

  if (loading) {
    return <div>Checking sponsor status...</div>;
  }

  if (isSponsor) {
    return <>{children}</>;
  }

  return <SponsorGate onRefresh={refresh} />;
}

/**
 * Example: Gating a specific feature
 */
export function PortfolioFeature() {
  const { isSponsor, loading, refresh } = useSponsorStatus();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {isSponsor ? (
        <div className="portfolio">
          <h1>Your Portfolio</h1>
          {/* Your portfolio content here */}
        </div>
      ) : (
        <SponsorGate onRefresh={refresh} />
      )}
    </div>
  );
}

/**
 * Example: Conditionally showing sponsor-only UI elements
 */
export function PortfolioActions() {
  const { isSponsor } = useSponsorStatus();

  return (
    <div>
      {isSponsor && (
        <button>Sync to GitHub</button>
      )}
      
      {isSponsor && (
        <button>Portfolio Settings</button>
      )}
    </div>
  );
}
