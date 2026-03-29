/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);

  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () =>
            handleClick(container)
          );
        }
      });
    };
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>

      <div className="what-box">
        <div className="what-box-in">

          {/* FULL STACK DEVELOPMENT */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-content-in">
              <h3>FULL STACK DEVELOPMENT</h3>
              <h4>Description</h4>
              <p>
                I build scalable and high-performance web applications using
                modern full stack technologies. From responsive front-end
                interfaces to robust backend systems, I focus on clean
                architecture, performance optimization, and seamless user
                experience.
              </p>

              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">React</div>
                <div className="what-tags">Next.js</div>
                <div className="what-tags">Node.js</div>
                <div className="what-tags">NestJS</div>
                <div className="what-tags">JavaScript</div>
                <div className="what-tags">TypeScript</div>
                <div className="what-tags">Express.js</div>
                <div className="what-tags">TypeORM</div>
                <div className="what-tags">PostgreSQL</div>
                <div className="what-tags">Redis</div>
                <div className="what-tags">RabbitMQ</div>
              </div>
            </div>
          </div>

          {/* BACKEND / SYSTEM DESIGN */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-content-in">
              <h3>BACKEND & SYSTEM DESIGN</h3>
              <h4>Description</h4>
              <p>
                I design efficient backend systems with focus on scalability,
                security, and performance. Experienced in building REST APIs,
                handling authentication, managing databases, and implementing
                caching and messaging systems for real-world applications.
              </p>

              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">REST APIs</div>
                <div className="what-tags">Authentication</div>
                <div className="what-tags">Microservices</div>
                <div className="what-tags">Docker</div>
                <div className="what-tags">PostgreSQL</div>
                <div className="what-tags">Redis Cache</div>
                <div className="what-tags">RabbitMQ Queues</div>
                <div className="what-tags">MVC Architecture</div>
                <div className="what-tags">Scalability</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");

  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}