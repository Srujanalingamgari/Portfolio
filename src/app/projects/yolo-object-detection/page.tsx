"use client";

import { Header } from "../../components/Header";

export default function YoloObjectDetectionProjectPage() {
  return (
    <>
      <Header />

      <main className="page">
        <section className="hero">
          <div className="hero-image">
            <img
              src="/profile.jpg"
              alt="Objects being detected for smart travel application"
            />
          </div>

          <div className="hero-content">
            <div className="hero-heading-row">
              <h1 className="hero-title-main">YOLOv11 Object Detection</h1>
              <div className="hero-line" aria-hidden="true"></div>
            </div>

            <p className="hero-subtext">
              Real‑time object detection for smart travel scenarios, identifying
              luggage, vehicles, and landmarks using YOLOv11.
            </p>

            <div className="hero-actions">
              <a
                className="btn-primary"
                href="/projects/files/yolo-object-detection-report.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View Project File
              </a>
              <button className="btn-ghost" type="button">
                <span className="play-circle">▶</span>
                <span>Demo Details</span>
              </button>
            </div>

            <div className="hero-page-indicator">
              Project | <span>02</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

