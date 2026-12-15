import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My journey <span>&</span>
          <br /> education
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech, Computer Science & Engineering</h4>
                <h5>GLA University, Mathura</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Started my B.Tech in CSE, building a strong foundation in
              programming, data structures, and core computer science while
              exploring web and mobile development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full-Stack Projects & Learning</h4>
                <h5>Self-driven</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Shipped real projects across the stack — a weather dashboard, a
              URL shortener with analytics, and an offline-first Flutter
              marketplace — and kept leveling up with React, TypeScript, and
              Node.js.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Building & Seeking Internship</h4>
                <h5>Open to 2026–27 opportunities</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building larger full-stack apps like TripIntel and going deeper on
              PostgreSQL, Next.js, and Redis, while looking for a software
              engineering internship where I can contribute and grow.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
