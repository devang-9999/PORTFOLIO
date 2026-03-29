import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">

          {/* Intro */}
          <div className="landing-intro">
            <h1>
              DEVANG
              <br />
              <span>TRIPATHI</span>
            </h1>
          </div>

          {/* Info */}
          <div className="landing-info">
            <h3>A Passionate</h3>

            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Full Stack</div>
              <div className="landing-h2-2">Developer</div>
            </h2>

            <h2>
              <div className="landing-h2-info">Web Developer</div>
              <div className="landing-h2-info-1">Problem Solver</div>
            </h2>
          </div>

        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;