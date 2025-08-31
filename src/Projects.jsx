import Contact from "./Contact";
import "./project-container.css";
import { useRef, useEffect } from "react";
import ProjectImage from "./ProjectImage";
function Projects() {
  const contactRef = useRef(null);
  useEffect(() => {
    const scrollToContact = () => {
      contactRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("scrollToContact", scrollToContact);
    return () => window.removeEventListener("scrollToContact", scrollToContact);
  }, []);
  return (
    <div className="project-container">
      <div className="project1">
        <div className="head">
          <h1>Projects</h1>
        </div>
        <svg
          className="wave-svg"
          viewBox="0 0 4937 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="gradient-bottom" x1="0" x2="0" y1="1" y2="0">
              <stop stopColor="rgba(243, 244, 245, 1)" offset="0%" />
              <stop stopColor="rgba(243, 244, 245, 1)" offset="100%" />
            </linearGradient>
          </defs>
          <path
            fill="url(#gradient-bottom)"
            d="M0,10L34.3,18.3C68.6,27,137,43,206,55C274.3,67,343,73,411,75C480,77,549,73,617,65C685.7,57,754,43,823,33.3C891.4,23,960,17,1029,18.3C1097.1,20,1166,30,1234,31.7C1302.9,33,1371,27,1440,23.3C1508.6,20,1577,20,1646,28.3C1714.3,37,1783,53,1851,56.7C1920,60,1989,50,2057,40C2125.7,30,2194,20,2263,23.3C2331.4,27,2400,43,2469,55C2537.1,67,2606,73,2674,71.7C2742.9,70,2811,60,2880,50C2948.6,40,3017,30,3086,26.7C3154.3,23,3223,27,3291,36.7C3360,47,3429,63,3497,73.3C3565.7,83,3634,87,3703,75C3771.4,63,3840,37,3909,23.3C3977.1,10,4046,10,4114,10C4182.9,10,4251,10,4320,13.3C4388.6,17,4457,23,4526,28.3C4594.3,33,4663,37,4731,31.7C4800,27,4869,13,4903,6.7L4937.1,0L4937.1,100L0,100Z"
          />
        </svg>
      </div>
      <div className="main-project">
        <ProjectImage size="large" />
        <div className="div"></div>
      </div>

      <div ref={contactRef}>
        <Contact />
      </div>
    </div>
  );
}
export default Projects;
