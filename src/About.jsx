import React from "react";
import PageLayout from "./components/PageLayout.jsx";
import romelImg from "./images/romel.jpg";

export default function AboutPage() {
  return (
    <PageLayout activePath="/about">
      <div className="about-layout">
        <aside className="about-sidebar">
          <div className="sidebar-top">
            <div className="avatar-wrap">
              <img src={romelImg} alt="Romel Premacio" className="avatar-img" />
            </div>

            <h2 className="sidebar-name">Romel E. Premacio</h2>
          </div>

          <div className="sidebar-card contact">
            <h4>Contact</h4>
            <ul className="contact-list">
              <li>📞 09099965586</li>
              <li>✉️ romelpremacio@gmail.com</li>
              <li>📍 Datag Buagsong, Cordova, Cebu</li>
            </ul>
          </div>

          <div className="sidebar-card aboutme">
            <h4>About Me</h4>
            <p>
              Motivated IT student with a passion for systems and network
              administration. Experienced in troubleshooting hardware and
              software issues, managing computer networks, and providing
              technical support. Seeking a role to apply technical skills and
              gain hands-on experience in a professional IT environment.
            </p>
          </div>

          <div className="sidebar-card skills">
            <h4>Skills</h4>
            <ul>
              <li>Management Skills</li>
              <li>Creativity</li>
              <li>Digital Marketing</li>
              <li>Negotiation</li>
              <li>Critical Thinking</li>
              <li>Leadership</li>
            </ul>
          </div>
        </aside>

        <main className="about-main">
          <section className="main-card education">
            <h3>Education</h3>
            <ul className="timeline">
              <li>
                <div className="marker" />
                <div className="timeline-body">
                  <strong>Cordova National High School (Junior High)</strong>
                  <div className="muted">Day-as, Cordova, Cebu</div>
                </div>
                <div className="muted right">2016 – 2020</div>
              </li>

              <li>
                <div className="marker" />
                <div className="timeline-body">
                  <strong>Cordova National High School (Senior High)</strong>
                  <div className="muted">Day-as, Cordova, Cebu</div>
                </div>
                <div className="muted right">2020 – 2023</div>
              </li>
            </ul>
          </section>

          <section className="main-card experience">
            <h3>Experience</h3>
            <ul className="timeline">
              <li>
                <div className="marker" />
                <div className="timeline-body">
                  <strong>Production Worker — MA-I</strong>
                  <div className="muted">Ibo, Lapu-Lapu City</div>
                </div>
                <div className="muted right">2016 – 2017</div>
              </li>

              <li>
                <div className="marker" />
                <div className="timeline-body">
                  <strong>Bagger — General Milling Corporation</strong>
                  <div className="muted">Pajo, Lapu-Lapu City</div>
                </div>
                <div className="muted right">2018 – 2019</div>
              </li>
            </ul>
          </section>

          <section className="main-card references">
            <h3>References</h3>
            <div className="ref-card">
              <strong>Elizabeth Premacio</strong>
              <div className="muted">Housewife</div>
              <div className="ref-contacts">
                <div>Phone: 09099965586</div>
                <div>Email: ElizabethAre21@gmail.com</div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </PageLayout>
  );
}

