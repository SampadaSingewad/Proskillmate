import React from "react";
import "./feature.css";

const featuresData = [
  {
    title: "100+ In-Demand Courses",
    desc: "Access certification-aligned programs in Cloud, Cybersecurity, AI, Data, and Business from Microsoft & AI CERTs®.",
    icon: "🎓",
  },
  {
    title: "Guided Learning Paths",
    desc: "Structured roadmaps with milestone tracking and progress dashboards to keep you focused and motivated.",
    icon: "🧭",
  },
  {
    title: "Recognized Certifications",
    desc: "Earn globally recognized certificates you can showcase on LinkedIn, resumes, and portfolios.",
    icon: "🏆",
  },
  {
    title: "Simple & Transparent Pricing",
    desc: "One affordable subscription unlocks unlimited learning—no hidden fees or upsells.",
    icon: "💳",
  },
  {
    title: "Learn Anytime, Anywhere",
    desc: "Fully self-paced and device-friendly learning with no schedules or deadlines.",
    icon: "📱",
  },
  {
    title: "Progress & Skill Insights",
    desc: "Visual dashboards help you track growth, skills gained, and career readiness.",
    icon: "📊",
  },
];

export default function Features() {
  return (
    <section className="features-section">
      <div className="container">

        {/* SECTION HEADER */}
        <div className="text-center mb-5">
          <span className="features-badge">Platform Highlights</span>
          <h2 className="features-title">
            Everything You Need to <span>Succeed</span>
          </h2>
          <p className="features-subtitle">
            Powerful features designed to accelerate learning and career growth.
          </p>
        </div>

        <div className="row g-4">
          {featuresData.map((item, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div className="feature-card h-100">

                <div className="feature-icon">
                  {item.icon}
                </div>

                <h5>{item.title}</h5>
                <p>{item.desc}</p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
