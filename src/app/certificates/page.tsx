"use client";

import { Header } from "../components/Header";

export default function CertificatesPage() {
  return (
    <>
      <Header />

      <main className="page">
        <section className="hero">
          <div className="hero-image">
            <img
              src="/profile.jpg"
              alt="Certificates and achievements of Lingamgari Srujana"
            />
          </div>

          <div className="hero-content">
            <div className="hero-heading-row">
              <h1 className="hero-title-main">Certificates</h1>
              <div className="hero-line" aria-hidden="true"></div>
            </div>

            <p className="hero-subtext">
              A collection of my completed courses, virtual experience programs,
              and language certifications that reflect my learning journey.
            </p>

            <div className="hero-actions">
              <a
                className="btn-primary"
                href="/certificates/files/certificates-summary.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Download All Certificates (PDF)
              </a>
              <button className="btn-ghost" type="button">
                <span className="play-circle">▶</span>
                <span>See Individual Certificates</span>
              </button>
            </div>

            <div className="hero-page-indicator">
              Page | <span>Certificates</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

