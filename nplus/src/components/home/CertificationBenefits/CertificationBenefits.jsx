import "./CertificationBenefits.css";
import book from "../../../assets/icons/book.svg";
import clock from "../../../assets/icons/clock.svg";
import chart from "../../../assets/icons/chart.svg";

export default function CertificationBenefits() {
  return (
    <section className="cert-section">
      <div className="container">

        {/* BADGE */}
        <div className="text-center mb-3">
          <span className="cert-badge">Why ProSkillMate</span>
        </div>

        {/* TITLE */}
        <h2 className="cert-title text-center mb-5">
          Unlock the Power of <span>ProSkillMate</span> Certifications
        </h2>

        <div className="row g-4 justify-content-center">

          {[
            {
              icon: book,
              title: "Diverse Course Library",
              desc: "Access 100+ expert-led programs across AI, Cloud, Cybersecurity, Data, and Microsoft technologies.",
            },
            {
              icon: clock,
              title: "Learn on Your Schedule",
              desc: "Self-paced learning with complete flexibility. No deadlines, no pressure — just progress.",
            },
            {
              icon: chart,
              title: "Future-Ready Skills",
              desc: "Upskill and reskill with industry-aligned training that drives real career and business impact.",
            },
          ].map((item, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div className="cert-card">
                <div className="cert-icon">
                  <img src={item.icon} alt={item.title} />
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
