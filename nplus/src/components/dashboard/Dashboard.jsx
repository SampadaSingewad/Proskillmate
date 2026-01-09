import "./Dashboard.css";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    window.location.href = "/login";
    return null;
  }

  return (
    <div className="dashboard-page">

      {/* HERO */}
      <section className="dashboard-hero">
        <div className="container">
          <h1>Welcome back, {user.first_name}!</h1>
          <p>
            Continue your learning journey. You're making great progress!
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="dashboard-stats container">
        <div className="row g-4">

          <div className="col-md-4">
            <div className="stat-card">
              <div>
                <h6>Available Courses</h6>
                <h3>4</h3>
              </div>
              <span className="stat-icon">📘</span>
            </div>
          </div>

          <div className="col-md-4">
            <div className="stat-card">
              <div>
                <h6>Courses in Progress</h6>
                <h3>1</h3>
              </div>
              <span className="stat-icon">⏳</span>
            </div>
          </div>

          <div className="col-md-4">
            <div className="stat-card gray">
              <div>
                <h6>Completed Courses</h6>
                <h3>0</h3>
              </div>
              <span className="stat-icon">🏆</span>
            </div>
          </div>

        </div>
      </section>

      {/* RECENT */}
      <section className="container recent-section">
        <h2>Recently Accessed</h2>
        <p className="text-muted">
          Jump back into your in-progress learning
        </p>

        <div className="recent-card">
          <img
            src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"
            alt="course"
          />
          <span className="progress-badge">0%</span>
        </div>
      </section>

    </div>
  );
}
