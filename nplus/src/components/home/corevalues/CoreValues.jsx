import "./CoreValues.css";
import customer from "../../../assets/icons/customer.svg";
import learner from "../../../assets/icons/learner.svg";
import innovation from "../../../assets/icons/innovation.svg";
import partner from "../../../assets/icons/partner.svg";

export default function CoreValues() {
  return (
    <section className="core-values-section">
      <div className="container">

        {/* SECTION HEADER */}
        <div className="text-center mb-5">
          <span className="section-badge">What Drives Us</span>
          <h2 className="section-title mt-3">
            Our Core <span>Values</span>
          </h2>
          <p className="section-subtitle">
            The principles that guide our mission and shape every experience we create.
          </p>
        </div>

        <div className="row g-4">

          {[
            {
              icon: customer,
              title: "Customers First",
              desc: "Every decision we make starts with understanding and serving customer needs.",
            },
            {
              icon: learner,
              title: "Learner-Centric",
              desc: "We empower learners with accessible, impactful certifications that fuel growth.",
            },
            {
              icon: innovation,
              title: "Driven by Innovation",
              desc: "We embrace emerging technologies like AI and Blockchain to stay ahead.",
            },
            {
              icon: partner,
              title: "Partner-Focused",
              desc: "We believe collaboration creates stronger, long-lasting success.",
            },
          ].map((item, index) => (
            <div key={index} className="col-lg-3 col-md-6">
              <div className="value-card">
                <div className="icon-box">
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
