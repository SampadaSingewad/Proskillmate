import React, { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "What does the N+® subscription include?",
    answer:
      "You get 12 months of unlimited access to over 100 certification-aligned courses from Microsoft, AI CERTs®, and more."
  },
  {
    question: "Can I download videos or access them offline?",
    answer:
      "Currently, content streaming requires an active internet connection. Offline access is not supported."
  },
  {
    question: "Are there live classes or instructors?",
    answer:
      "No. N+® is a fully self-paced platform designed for independent and flexible learning."
  },
  {
    question: "Can I use N+® on mobile devices?",
    answer:
      "Yes. The platform is fully responsive and accessible via mobile browsers and our mobile app."
  },
  {
    question: "What certifications are included?",
    answer:
      "Courses align with globally recognized certifications in AI, Cloud, Cybersecurity, Data, Business, and more."
  },
  {
    question: "How do guided learning paths work?",
    answer:
      "Courses are organized into structured learning paths that take you from beginner to advanced levels."
  },
  {
    question: "Will I receive a certificate after completion?",
    answer:
      "Yes. You'll receive a downloadable completion certificate, shareable on LinkedIn and job portals."
  },
  {
    question: "How does the annual subscription work?",
    answer:
      "One annual subscription unlocks unlimited access—no hidden fees or upsells."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="faq-section">
      <div className="text-center mb-5">
        <span className="faq-badge">Support</span>
        <h2 className="faq-heading">Frequently Asked Questions</h2>
        <p className="faq-subtitle">
          Everything you need to know about the N+® learning experience.
        </p>
      </div>

      <div className="faq-wrapper">
        {faqData.map((item, index) => (
          <div
            key={index}
            className={`faq-item ${activeIndex === index ? "active" : ""}`}
            onClick={() =>
              setActiveIndex(activeIndex === index ? null : index)
            }
          >
            <div className="faq-question">
              <span>{item.question}</span>
              <span className="faq-icon">
                {activeIndex === index ? "−" : "+"}
              </span>
            </div>

            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
