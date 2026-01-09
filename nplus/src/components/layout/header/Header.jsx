import "./Header.css";
import logo from "../../../assets/images/proskillmatelogo.png";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="main-header">
      <div className="container">
        <div className="row align-items-center">

          {/* LOGO */}
          <div className="col-6 col-md-4">
            <Link to="/" className="logo-wrapper">
              <img src={logo} alt="ProSkillMate Logo" className="header-logo" />
            </Link>
          </div>

          {/* ACTIONS */}
          <div className="col-6 col-md-8">
            <div className="header-actions">
              <Link to="/signup" className="signup-link">
                Create Account
              </Link>
              <Link to="/login" className="login-btn">
                Login
              </Link>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
