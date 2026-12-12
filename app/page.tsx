
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MuseumCanvas from "@/components/experience/MuseumCanvas";

const exhibitions = [
  {
    id: "01",
    title: "Code Analysis",
    subtitle: "Understand your existing codebase",
    description:
      "Explore your application's internal structure, identify legacy patterns, detect code smells and understand its current engineering quality.",
    concepts: ["Source Code Analysis", "Technical Debt Detection", "Code Quality", "Legacy Detection"],
    action: "Analyze a project",
  },
  {
    id: "02",
    title: "System Architecture",
    subtitle: "Design systems that scale",
    description:
      "Discover architectural patterns, identify tightly coupled components and design maintainable, scalable application structures.",
    concepts: ["Monolithic Architecture", "Microservices", "Design Patterns", "System Design"],
    action: "Explore architecture",
  },
  {
    id: "03",
    title: "Dependency Management",
    subtitle: "Build a reliable dependency ecosystem",
    description:
      "Understand project dependencies, identify outdated packages and improve compatibility, security and maintainability.",
    concepts: ["Package Management", "Version Control", "Dependency Graphs", "Vulnerability Detection"],
    action: "Inspect dependencies",
  },
  {
    id: "04",
    title: "Containerization",
    subtitle: "Make applications portable",
    description:
      "Learn how to package applications into consistent environments using containers and reproducible configurations.",
    concepts: ["Docker", "Container Images", "Docker Compose", "Environment Configuration"],
    action: "Explore containers",
  },
  {
    id: "05",
    title: "CI/CD & Deployment",
    subtitle: "Move from code to production",
    description:
      "Explore automated testing, continuous integration, deployment pipelines and production release strategies.",
    concepts: ["GitHub Actions", "CI/CD Pipelines", "Cloud Deployment", "Release Automation"],
    action: "Build a pipeline",
  },
  {
    id: "06",
    title: "Monitoring & Scalability",
    subtitle: "Keep production systems healthy",
    description:
      "Understand application observability, error tracking, performance monitoring and strategies for handling growing workloads.",
    concepts: ["Logging", "Metrics", "Error Tracking", "Load Balancing"],
    action: "Explore monitoring",
  },
];

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  const activeExhibition = exhibitions.find(
    (zone) => zone.id === selectedZone
  );

  const returnToGallery = () => setSelectedZone(null);

  const returnToEntrance = () => {
    setSelectedZone(null);
    setEntered(false);
  };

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
        animate={{
          opacity: entered ? 0 : 1,
          y: entered ? -40 : 0,
        }}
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

      <AnimatePresence mode="wait">
        {entered && (
          <motion.section
            key={selectedZone ?? "gallery"}
            className="museum-entry"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45 }}
          >
            {!activeExhibition ? (
              <>
                <span className="hero-eyebrow">
                  WELCOME, ENGINEER
                </span>

                <h2>Choose your exhibition.</h2>

                <p>
                  Your engineering evolution begins here.
                  Explore the six stages of production readiness.
                </p>

                <div className="exhibition-links">
                  {exhibitions.map((zone) => (
                    <button
                      key={zone.id}
                      className="exhibition-item"
                      onClick={() => setSelectedZone(zone.id)}
                    >
                      <span>{zone.id}</span>
                      {zone.title}
                      <span>↗</span>
                    </button>
                  ))}
                </div>

                <button
                  className="back-button"
                  onClick={returnToEntrance}
                >
                  ← RETURN TO ENTRANCE
                </button>
              </>
            ) : (
              <>
                <span className="hero-eyebrow">
                  EXHIBITION {activeExhibition.id} / 06
                </span>

                <h2>{activeExhibition.title}</h2>

                <p>{activeExhibition.subtitle}</p>

                <p>{activeExhibition.description}</p>

                <div className="exhibition-concepts">
                  <span className="small-label">
                    ENGINEERING CONCEPTS
                  </span>

                  <div className="exhibition-links">
                    {activeExhibition.concepts.map((concept) => (
                      <div
                        className="exhibition-item"
                        key={concept}
                      >
                        <span>◇</span>
                        {concept}
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  className="enter-button"
                  onClick={() =>
                    alert(
                      `${activeExhibition.title} workspace is coming next!`
                    )
                  }
                >
                  {activeExhibition.action}
                  <span>↗</span>
                </button>

                <button
                  className="back-button"
                  onClick={returnToGallery}
                >
                  ← BACK TO EXHIBITIONS
                </button>
              </>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      <footer className="museum-footer">
        <span>AN INTERACTIVE ENGINEERING EXPERIENCE</span>
        <span>SCROLL TO EXPLORE · 3D ENVIRONMENT</span>
      </footer>
    </main>
  );
}
