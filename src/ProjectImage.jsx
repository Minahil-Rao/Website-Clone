import p1 from "./assets/p1.png";
import p2 from "./assets/p2.png";
import p3 from "./assets/p3.png";
import p4 from "./assets/p4.png";
import { useEffect, useRef, useState } from "react";
import "./ProjectImage.css";

function ProjectImage({ size = "large" }) {
  const images1 = [p1, p2, p3,p4];
  const images2 = [p4,p3, p2, p1];

  const [index1, setIndex1] = useState(0);
  const [index2, setIndex2] = useState(0);

  const interval1 = useRef(null);
  const interval2 = useRef(null);

  useEffect(() => {
    startSlideshow();
    return stopSlideshow;
  }, []);

  const startSlideshow = () => {
    interval1.current = setInterval(() => {
      setIndex1((prev) => (prev + 1) % images1.length);
    }, 1000);
    interval2.current = setInterval(() => {
      setIndex2((prev) => (prev + 1) % images2.length);
    }, 1000);
  };

  const stopSlideshow = () => {
    clearInterval(interval1.current);
    clearInterval(interval2.current);
  };

  const imageBoxClass = size === "small" ? "box1 small" : "box1";
  const arrowClass = size === "small" ? "arrow small" : "arrow";

  return (
    <div className="box">
      <div className="card">
        <div
          className={imageBoxClass}
          style={{ backgroundImage: `url(${images1[index1]})` }}
          onMouseEnter={() => clearInterval(interval1.current)}
          onMouseLeave={() => {
            interval1.current = setInterval(() => {
              setIndex1((prev) => (prev + 1) % images1.length);
            }, 1000);
          }}
        ></div>
        <div className={arrowClass}>
          <h3 className="box-text">
            Unleash Your Mind with BrainStormer: Exploring the UI Design of a
            Cutting-Edge Quiz App
          </h3>
          <div className="circle">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="arrow-icon"
            >
              <path
                d="M6 18L18 6M18 6H9M18 6V15"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="card">
        <div
          className={imageBoxClass}
          style={{ backgroundImage: `url(${images2[index2]})` }}
          onMouseEnter={() => clearInterval(interval2.current)}
          onMouseLeave={() => {
            interval2.current = setInterval(() => {
              setIndex2((prev) => (prev + 1) % images2.length);
            }, 1000);
          }}
        ></div>
        <div className={arrowClass}>
          <h3 className="box-text">
            Unleash Your Mind with BrainStormer: Exploring the UI Design of a
            Cutting-Edge Quiz App
          </h3>
          <div className="circle">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="arrow-icon"
            >
              <path
                d="M6 18L18 6M18 6H9M18 6V15"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectImage;
