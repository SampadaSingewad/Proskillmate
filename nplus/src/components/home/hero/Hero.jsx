import "./Hero.css";
import heroImg from "../../../assets/images/It-worker.jpg";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-lg-6 hero-content">
            <span className="hero-badge">🚀 Learn • Build • Grow</span>

            <h1 className="hero-title">
              Start Learning Smarter
              <br />
              <span>Anytime, Anywhere</span>
            </h1>

            <p className="hero-subtitle">
              Upgrade your skills with industry-focused courses, expert
              mentors, and flexible learning paths designed for real-world
              success.
            </p>

            <div className="hero-actions">
              <button className="hero-btn primary">
                Start Learning Today
              </button>
              <button className="hero-btn secondary">
                View Courses
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="col-lg-6 text-center hero-image">
            <img
              src={heroImg}
              alt="Learning illustration"
              className="img-fluid"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
