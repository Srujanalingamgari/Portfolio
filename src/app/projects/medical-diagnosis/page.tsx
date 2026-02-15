"use client";

import { Header } from "../../components/Header";

export default function MedicalDiagnosisProjectPage() {
  return (
    <>
      <Header />

      <main className="page">
        <section className="hero">
          <div className="hero-image">
            <img
              src="/profile.jpg"
              alt="Medical AI diagnosis dashboard illustration"
            />
          </div>

          <div className="hero-content">
            <div className="hero-heading-row">
              <h1 className="hero-title-main">Medical Diagnosis with AI</h1>
              <div className="hero-line" aria-hidden="true"></div>
            </div>

            <p className="hero-subtext">
              A web‑based decision support system that predicts diseases such as
              diabetes, heart disease, Parkinson&apos;s, lung cancer, and
              thyroid conditions using machine learning models.
            </p>

            <div className="hero-actions">
              <a
                className="btn-primary"
                href="/projects/files/medical-diagnosis-report.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View Project File
              </a>
              <button className="btn-ghost" type="button">
                <span className="play-circle">▶</span>
                <span>See Use Cases</span>
              </button>
            </div>

            <div className="hero-page-indicator">
              Project | <span>03</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

