import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Aayuwellveda",
    category: "E-commerce Web App",
    tools: "React, Redux, JavaScript, Material UI",
    image: "/images/aayuwellveda.webp",
  },
  {
    title: "URL Shortener",
    category: "Full Stack App",
    tools: "Node.js, Express, MongoDB, EJS, Auth",
    image: "/images/urlshortener.webp",
  },
  {
    title: "Crop Recommendation",
    category: "ML Web App",
    tools: "Python, Flask, Scikit-learn",
    image: "/images/crop.webp",
  },
  {
    title: "Library Management",
    category: "System Application",
    tools: "C++, OOP, File Handling",
    image: "/images/library.webp",
  },
  {
    title: "Radhyam Website",
    category: "CMS Website",
    tools: "WordPress, PHP, MySQL",
    image: "/images/radhyam.webp",
  },
  {
    title: "Full Stack Systems",
    category: "Backend Engineering",
    tools: "NestJS, PostgreSQL, Redis, RabbitMQ, TypeORM",
    image: "/images/backend.webp",
  },
];

const Work = () => {
  useEffect(() => {
    const boxes = document.getElementsByClassName("work-box");
    if (!boxes.length) return;

    let translateX = 0;

    function setTranslateX() {
      const rectLeft =
        document.querySelector(".work-container")?.getBoundingClientRect()
          .left || 0;

      const rect = boxes[0].getBoundingClientRect();

      const parentWidth =
        boxes[0].parentElement?.getBoundingClientRect().width || 0;

      const padding =
        parseInt(window.getComputedStyle(boxes[0]).padding) / 2 || 0;

      translateX =
        rect.width * boxes.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>

                <h4>Tools & Tech</h4>
                <p>{project.tools}</p>
              </div>

              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;