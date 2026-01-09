import "./Assistance.css";

import supportIcon from "../../../assets/icons/twentyseven.svg";
import lightningIcon from "../../../assets/icons/fast-time.svg";
import headsetIcon from "../../../assets/icons/Support.svg";

const assistanceData = [
  {
    title: "24/7 Expert Support",
    desc: "Get help anytime from experienced professionals who understand your learning needs.",
    icon: supportIcon,
  },
  {
    title: "Fast & Personalized Help",
    desc: "Quick resolutions with solutions tailored specifically to your goals and challenges.",
    icon: lightningIcon,
  },
  {
    title: "Always By Your Side",
    desc: "From onboarding to career growth, our support team is with you at every step.",
    icon: headsetIcon,
  },
];

export default function Assistance() {
  return (
    <section className="assistance-section">
      <div className="container">

        {/* SECTION HEADER */}
        <div className="text-center mb-5">
          <span className="assistance-badge">Support</span>
          <h2 className="assistance-title">
            Need <span>Assistance</span>? We’re Here to Help
          </h2>
          <p className="assistance-subtitle">
            Reliable support designed to keep your learning journey smooth and stress-free.
          </p>
        </div>

        {/* CARDS */}
        <div className="row">
          {assistanceData.map((item, index) => (
            <div key={index} className="col-lg-4 col-md-6 mb-4">
              <div className="assistance-card">
                <div className="assistance-icon">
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
