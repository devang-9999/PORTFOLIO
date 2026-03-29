import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {/* Internship Experience */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer Intern</h4>
                <h5>Zenmpk</h5>
              </div>
              <h3>Jan 2025 – Jan 2026</h3>
            </div>
            <p>
              Worked as a Full Stack Developer Intern, contributing to the
              development of responsive and scalable web applications. Built and
              maintained front-end interfaces using modern JavaScript frameworks
              and implemented backend functionalities using Node.js and
              Express. Collaborated with the team to design APIs, manage
              databases, and improve application performance and user experience.
            </p>
          </div>

          {/* Optional: Add more experiences later */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Aspiring Full Stack Developer</h4>
                <h5>Personal Projects & Learning</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Built multiple full-stack projects including e-commerce platforms,
              authentication systems, and machine learning-based applications.
              Strengthened skills in React, Node.js, MongoDB, and problem-solving
              through Data Structures and Algorithms.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Currently Open to Opportunities</h4>
                <h5>Full Stack Developer Roles</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Actively seeking full-time opportunities as a Full Stack Developer
              to apply my skills in building scalable applications and delivering
              impactful solutions while continuing to learn and grow in a
              professional environment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;