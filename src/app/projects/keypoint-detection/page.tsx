"use client";

import { Header } from "../../components/Header";

export default function KeypointDetectionProjectPage() {
  return (
    <>
      <Header />

      <main className="page">
        <section className="hero">
          <div className="hero-image">
            <a
              href="/projects/files/keypoint-detection-report.pdf"
              target="_blank"
              rel="noreferrer"
              className="hero-image-link"
            >
              <img
                src="/projects/keypoint-output.png"
                alt="Output screen of key point detection using transfer learning"
              />
            </a>
          </div>

          <div className="hero-content">
            <div className="hero-heading-row">
              <h1 className="hero-title-main">Key Point Detection</h1>
              <div className="hero-line" aria-hidden="true"></div>
            </div>

            <p className="hero-subtext">
              A computer vision project that detects anatomical key points on
              dog images using transfer learning on the Stanford Dogs dataset.
            </p>

            <div className="hero-actions">
              <a
                className="btn-primary"
                href="/projects/files/keypoint-detection-report.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View Project File
              </a>
              <button className="btn-ghost" type="button">
                <span className="play-circle">▶</span>
                <span>Project Overview</span>
              </button>
            </div>

            <div className="hero-page-indicator">
              Project | <span>01</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

