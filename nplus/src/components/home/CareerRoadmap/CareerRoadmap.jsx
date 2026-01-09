import "./CareerRoadmap.css";
import { useState } from "react";

export default function CareerRoadmap() {
  const [activeIndex, setActiveIndex] = useState(0);

  const steps = [
    {
      title: "Define your destination",
      content:
        "Set a clear career goal using insights into market demand and required skills for your dream role.",
    },
    {
      title: "Choose your learning path",
      content:
        "Follow a personalized learning journey with relevant courses and hands-on projects.",
    },
    {
      title: "Earn recognized certifications",
      content:
        "Gain globally recognized certifications that strengthen your resume and credibility.",
    },
    {
      title: "Grow with confidence",
      content:
        "Apply your skills to real opportunities, unlocking promotions and long-term growth.",
    },
  ];

  return (
    <section className="roadmap-section">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-lg-6 mb-5 mb-lg-0">
            <span className="roadmap-badge">Career Path</span>

            <h2 className="roadmap-title">
              Transform Your Career with <span>ProSkillMate</span>
            </h2>

            <p className="roadmap-subtitle">
              A structured roadmap designed to turn your ambition into success.
            </p>

            <ul className="roadmap-list">
              <li>Focus on high-demand skills.</li>
              <li>Learn with personalized paths.</li>
              <li>Earn certifications that employers trust.</li>
            </ul>
          </div>

          {/* RIGHT ACCORDION */}
          <div className="col-lg-6">
            <div className="accordion-box">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`accordion-item ${
                    activeIndex === index ? "active" : ""
                  }`}
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                >
                  <div className="accordion-header">
                    <div className="step-number">{index + 1}</div>
                    <h6>{step.title}</h6>
                    <span className="arrow">
                      {activeIndex === index ? "−" : "+"}
                    </span>
                  </div>

                  {activeIndex === index && (
                    <div className="accordion-body">
                      <p>{step.content}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
