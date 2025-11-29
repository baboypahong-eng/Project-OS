import React from "react";

const NAV_LINKS = [
  { path: "/portfolio", label: "Portfolio" },
  { path: "/projects", label: "Projects" },
  // Marketplace route removed
  { path: "/cpu-scheduling", label: "CPU Scheduling" },
  { path: "/about", label: "About" },
  { path: "/skills", label: "Skills" },
  { path: "/contact", label: "Contact" },
];

export default function PageLayout({ activePath, children }) {
  const handleNavigate = (path) => {
    if (window.location.pathname === path) return;
    window.location.href = path;
  };

  return (
    <>
      <div className="viewport">
        <div className="resume-card">
        <nav className="primary-nav">
          {NAV_LINKS.map((link) => (
            <button
              key={link.path}
              className={activePath === link.path ? "active" : ""}
              onClick={() => handleNavigate(link.path)}
            >
              {link.label}
            </button>
          ))}
        </nav>
        {children}
        </div>
      </div>

      <footer className="site-footer" role="contentinfo">
        <div className="site-footer-inner">© 2025 Romel Premacio. All rights reserved.</div>
      </footer>
    </>
  );
}

