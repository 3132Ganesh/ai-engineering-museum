
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import MuseumCanvas from "@/components/experience/MuseumCanvas";

export default function Home() {
  const [entered, setEntered] = useState(false);

  return (
    <main className="museum-landing">
      <MuseumCanvas entered={entered} />

      <header className="museum-header">
        <a href="/" className="museum-brand">
          <span className="brand-symbol">M</span>
          <span>AI ENGINEERING <b>MUSEUM</b></span>
        </a>

        <span className="header-location">
          DIGITAL ENGINEERING EXPERIENCE
        </span>

        <span className="header-version">EST. 2026</span>
      </header>

      <motion.section
        className="hero-content"
        animate={{ opacity: entered ? 0 : 1, y: entered ? -40 : 0 }}
        transition={{ duration: 0.7 }}
        style={{ pointerEvents: entered ? "none" : "auto" }}
      >
        <div className="hero-eyebrow">
          <span className="live-dot" />
          THE FUTURE OF SOFTWARE ENGINEERING
        </div>

        <h1>
          FROM CODE
          <br />
          TO <span>PRODUCTION.</span>
        </h1>

        <p>
          Transform your local application into a production-ready
          engineering system through an immersive AI-powered journey.
        </p>

        <button
          className="enter-button"
          onClick={() => setEntered(true)}
        >
          ENTER THE MUSEUM
          <span>↗</span>
        </button>

        <div className="hero-caption">
          EXPLORE · ANALYZE · MODERNIZE · DEPLOY
        </div>
      </motion.section>

      {entered && (
        <motion.section
          className="museum-entry"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 1 }}
        >
          <span className="hero-eyebrow">WELCOME, ENGINEER</span>
          <h2>Choose your exhibition.</h2>
          <p>Your engineering evolution begins here.</p>

          <div className="exhibition-links">
            {[
              "Code Analysis",
              "System Architecture",
              "Dependency Management",
              "Containerization",
              "CI/CD & Deployment",
              "Monitoring & Scalability",
            ].map((zone, index) => (
              <button key={zone} className="exhibition-item">
                <span>0{index + 1}</span>
                {zone}
                <span>↗</span>
              </button>
            ))}
          </div>

          <button
            className="back-button"
            onClick={() => setEntered(false)}
          >
            ← RETURN TO ENTRANCE
          </button>
        </motion.section>
      )}

      <footer className="museum-footer">
        <span>AN INTERACTIVE ENGINEERING EXPERIENCE</span>
        <span>SCROLL TO EXPLORE · 3D ENVIRONMENT</span>
      </footer>
    </main>
  );
}
