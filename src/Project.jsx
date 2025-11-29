import React from "react";
import PageLayout from "./components/PageLayout.jsx";
import sampleImg from "./images/hmm.png";
import profileImg from "./images/IT.jpg";

// Single project details (AD-Project1)
const PROJECT = {
  id: "ad-project-1",
  title: "AD Project 1 — Dota 2 Marketplace",
  desc: "A Dota 2 marketplace demo built as part of AD-Project1. This project demonstrates a simple product grid, item cards, and links to detailed source on GitHub.",
  img: sampleImg,
  url: "https://github.com/XxomelxX/AD-Project1",
};

const PROFILE = {
  id: "profile-act1",
  title: "My Profile — Act 1",
  desc: "A simple profile page demo (Act 1) showcasing personal details, an avatar, and skills. Source and files are available in the GitHub repo linked below.",
  img: profileImg,
  url: "https://github.com/XxomelxX/apps-dev-act1/tree/main/Act%201",
};

export default function ProjectsPage() {
  return (
    <PageLayout activePath="/projects">
      <section className="market-hero">
        <div className="market-hero-inner">
          <div className="market-icon">📁</div>
          <h1>{PROJECT.title}</h1>
        </div>
      </section>

      <section className="market-wrapper">
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gap: 20 }}>
          {/* AD Project 1 */}
          <article className="market-card dark" key={PROJECT.id} style={{ display: 'flex', gap: 20, alignItems: 'stretch' }}>
            <div className="market-image" style={{ backgroundImage: `url(${PROJECT.img})`, minWidth: 360, height: 240, borderRadius: 8 }} />

            <div className="market-body" style={{ textAlign: 'left' }}>
              <h4 className="market-title">{PROJECT.title}</h4>
              <p className="market-desc" style={{ marginTop: 8 }}>{PROJECT.desc}</p>
              <div style={{ marginTop: 18 }}>
                <a className="primary-btn download-resume" href={PROJECT.url} target="_blank" rel="noopener noreferrer">View on GitHub</a>
              </div>
            </div>
          </article>

          {/* Profile project */}
          <article className="market-card dark" key={PROFILE.id} style={{ display: 'flex', gap: 20, alignItems: 'stretch' }}>
            <div className="market-image" style={{ backgroundImage: `url(${PROFILE.img})`, minWidth: 360, height: 240, borderRadius: 8 }} />

            <div className="market-body" style={{ textAlign: 'left' }}>
              <h4 className="market-title">{PROFILE.title}</h4>
              <p className="market-desc" style={{ marginTop: 8 }}>{PROFILE.desc}</p>
              <div style={{ marginTop: 18 }}>
                <a className="primary-btn download-resume" href={PROFILE.url} target="_blank" rel="noopener noreferrer">View on GitHub</a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </PageLayout>
  );
}

