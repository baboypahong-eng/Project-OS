import React from "react";
import PageLayout from "./components/PageLayout.jsx";
import { experience } from "./data.js";
import romelImg from "./images/romel.jpg";

export default function PortfolioPage() {
  // no video modal in hero — removed per request
  return (
    <PageLayout activePath="/portfolio">
      <header className="hero hero-landing two-col">
        <div className="hero-inner hero-left">
          <div className="intro">
            <h1>Hi, I'm Romel Premacio</h1>
            <h2 className="role">Web Designer</h2>
            <p className="lede small"> I am a passionate coder who transforms complex problems into clean, efficient, and user-friendly software solutions.</p>

            <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1.4rem' }}>
              <button className="ghost-btn contact-cta" onClick={() => (window.location.href = '/contact')}>Contact Me</button>
            </div>
          </div>
        </div>

        <div className="hero-inner hero-right">
          <img className="hero-photo" src={romelImg} alt="Romel Premacio" />
        </div>
      </header>
      {/* video modal removed */}
    </PageLayout>
  );
}

