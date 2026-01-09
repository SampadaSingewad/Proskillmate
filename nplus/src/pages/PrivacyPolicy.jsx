import "./PrivacyPolicy.css";
import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  return (
    <>
      {/* HEADER */}
      <header className="pp-header">
        <div className="pp-header-left">
          <img src="/logo.png" alt="N+" className="pp-logo" />
        </div>

        <div className="pp-header-right">
          <Link to="/signup">Sign Up</Link>
          <Link to="/login" className="btn-login">Login</Link>
        </div>
      </header>

      {/* BACK LINK */}
      <div className="pp-back">
        <Link to="/">← Back to Home</Link>
      </div>

      {/* CONTENT */}
      <main className="pp-container">
        <h1>Privacy Policy</h1>
        <p className="pp-intro">
          Welcome to N+, a website owned and operated by Sarder Inc. This Privacy
          Policy outlines how we collect, use, disclose, and protect your personal
          information.
        </p>

        <section>
          <h2>1. Information We Collect</h2>
          <ul>
            <li><b>Personal Information:</b> Name, email, phone number.</li>
            <li><b>Usage Information:</b> IP address, browser type, pages visited.</li>
            <li><b>Financial Information:</b> Payment details (if applicable).</li>
            <li><b>Communication:</b> Emails and support interactions.</li>
          </ul>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <ul>
            <li>Provide and maintain services</li>
            <li>Improve platform experience</li>
            <li>Marketing and notifications</li>
            <li>Security and fraud prevention</li>
          </ul>
        </section>

        <section>
          <h2>3. Sharing Your Information</h2>
          <ul>
            <li>Service providers</li>
            <li>Legal authorities</li>
            <li>Business transfers</li>
          </ul>
        </section>

        <section>
          <h2>4. Your Rights</h2>
          <ul>
            <li>Access your data</li>
            <li>Correct inaccuracies</li>
            <li>Request deletion</li>
            <li>Opt-out of marketing</li>
          </ul>
        </section>

        <section>
          <h2>5. Security</h2>
          <p>
            We use industry-standard security measures, but no online transmission
            is 100% secure.
          </p>
        </section>

        <section>
          <h2>6. Third-Party Links</h2>
          <p>
            We are not responsible for privacy practices of external websites.
          </p>
        </section>

        <section>
          <h2>7. Changes to This Policy</h2>
          <p>
            Updates will be posted on this page. Please review periodically.
          </p>
        </section>

        <section>
          <h2>8. Contact Us</h2>
          <p>
            Email: <a href="mailto:support@nplus.global">support@nplus.global</a>
          </p>
        </section>

        <section>
          <h2>9. GDPR Compliance</h2>
          <p>
            We comply with GDPR regulations to ensure lawful and transparent
            processing of data.
          </p>
        </section>
      </main>
    </>
  );
}
