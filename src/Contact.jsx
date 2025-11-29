import React from "react";
import PageLayout from "./components/PageLayout.jsx";

export default function ContactPage() {
  return (
    <PageLayout activePath="/contact">
      <section className="contact-hero">
        <h1>Romel Premacio</h1>
        <h2 className="sub"> Web Designer</h2>
       
      </section>

      <section className="contact-grid">
        <div className="contact-left">
          <div className="contact-card email">
            <small>Email</small>
            <div className="big-contact">romelpremacio@gmail.com</div>
            <div className="muted">Prefer email for detailed inquiries</div>
          </div>

          <div className="contact-card phone">
            <small>Phone</small>
            <div className="big-contact">+63 909 966 5866</div>
            <div className="muted">SMS available</div>
          </div>

          <div className="contact-card location">
            <small>Location</small>
            <div className="big-contact">Datag, Buagsong, Cordova, Cebu</div>
          </div>
        </div>

        <aside className="contact-right">
          <div className="contact-card social white">
            <small>Social</small>
            <div style={{ display: 'flex', gap: 12 }}>
              <a href="https://m.facebook.com/Def3ndurs3lf/" target="_blank" rel="noreferrer">Facebook</a>
              {/* intentionally omit GitHub as requested */}
            </div>
          </div>
        </aside>
      </section>
    </PageLayout>
  );
}

