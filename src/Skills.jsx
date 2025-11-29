import React from "react";
import PageLayout from "./components/PageLayout.jsx";

const SKILLS = [
  {
    id: "html",
    title: "HTML/CSS",
    score: 90,
    icon: "💻",
    desc:
      "Proficient in semantic HTML structures and modern responsive CSS (Flexbox, Grid, animations).",
  },
  {
    id: "js",
    title: "JavaScript",
    score: 85,
    icon: "⚡",
    desc: "Strong foundation in ES6+ features and asynchronous programming; capable of building interactive apps.",
  },
  {
    id: "react",
    title: "React",
    score: 80,
    icon: "⚛️",
    desc: "Experienced building dynamic interfaces with hooks, state management and React Router.",
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    score: 85,
    icon: "🎨",
    desc: "Focused on user-centred design and accessibility; prototyping and design systems experience.",
  },
  {
    id: "responsive",
    title: "Responsive Design",
    score: 90,
    icon: "📱",
    desc: "Mobile-first layouts that work across devices using modern CSS techniques.",
  },
  {
    id: "figma",
    title: "Figma",
    score: 75,
    icon: "🖼️",
    desc: "Proficient with Figma for UI/UX prototyping, components and design handoffs.",
  },
];

export default function SkillsPage() {
  return (
    <PageLayout activePath="/skills">
      <section className="skills-hero">
        <h2>Skills & Expertise</h2>
      </section>

      <section className="skills-grid">
        {SKILLS.map((s) => (
          <article key={s.id} className="skill-card">
            <div className="skill-head">
              <div className="skill-icon">{s.icon}</div>
              <h3 className="skill-title">{s.title}</h3>
              <div className="skill-score">{s.score}%</div>
            </div>

            <div className="skill-desc">{s.desc}</div>

            <div className="skill-bar">
              <div className="skill-track">
                <div className="skill-fill" style={{ width: `${s.score}%` }} />
              </div>
            </div>
          </article>
        ))}
      </section>
    </PageLayout>
  );
}



