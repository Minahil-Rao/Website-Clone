import ServicesSection from "./ServicesSection";
import ProjectImage from "./ProjectImage";
import Industries from "./Industries";
import { useRef, useEffect } from "react";
import pic1 from "./assets/pic1.png";
import pic2 from "./assets/pic2.png";
import pic3 from "./assets/pic3.png";
import pic4 from "./assets/pic4.png";
import pic5 from "./assets/pic5.png";
import img1 from "./assets/img1.png";
import img2 from "./assets/img2.png";
import img3 from "./assets/img3.png";
import img4 from "./assets/img4.png";
import img5 from "./assets/img5.png";
import img6 from "./assets/img6.png";
import img7 from "./assets/img7.png";
import Contact from "./Contact";
function Home() {
  const contactRef = useRef(null);
 useEffect(() => {
    const scrollToContact = () => {
      contactRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("scrollToContact", scrollToContact);
    return () => window.removeEventListener("scrollToContact", scrollToContact);
  }, []);

  return (
    <div className="home">
      <div className="panel">
        <div className="left-panel">
          <h1 className="l1 blue">
            From Idea to
            <span className="orange"> delivery</span>
          </h1>
          <h2 className="l2 blue">
            Unlock the full potential of your project with our company
          </h2>
          <div className="blue list">
            <ul>
              <li>
                <svg
                  className="check-icon"
                  fill="#232b50"
                  version="1.1"
                  id="Capa_1"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="-42.41 -42.41 508.93 508.93"
                  xmlSpace="preserve"
                >
                  <g>
                    <g>
                      <path
                        d="M376.955,120.307c-6.514,0-11.807,5.286-11.807,11.807v215.593c0,22.785-18.539,41.322-41.322,41.322H64.936 
              c-22.781,0-41.322-18.537-41.322-41.322V88.816c0-22.786,18.541-41.323,41.322-41.323h258.89c6.525,0,11.809-5.287,11.809-11.807 
              c0-6.521-5.281-11.807-11.809-11.807H64.936C29.137,23.88,0,53.01,0,88.815v258.891c0,35.806,29.137,64.936,64.936,64.936h258.89 
              c35.812,0,64.938-29.13,64.938-64.936V132.113C388.762,125.594,383.482,120.307,376.955,120.307z"
                      ></path>
                      <path
                        d="M420.654,14.931c-4.611-4.612-12.096-4.612-16.693,0l-237.24,237.228l-59.297-59.291
              c-4.611-4.611-12.084-4.611-16.695,0c-4.611,4.612-4.611,12.086,0,16.695l67.656,67.639c2.307,2.308,5.328,3.459,8.348,3.459 
              c3.021,0,6.043-1.151,8.348-3.459c0-0.006,0-0.012,0.012-0.018L420.654,31.625C425.266,27.017,425.266,19.539,420.654,14.931z"
                      ></path>
                    </g>
                  </g>
                </svg>
                Quality Product
              </li>
              <li>
                <svg
                  className="check-icon"
                  fill="#232b50"
                  version="1.1"
                  id="Capa_1"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="-42.41 -42.41 508.93 508.93"
                  xmlSpace="preserve"
                >
                  <g>
                    <g>
                      <path
                        d="M376.955,120.307c-6.514,0-11.807,5.286-11.807,11.807v215.593c0,22.785-18.539,41.322-41.322,41.322H64.936 
              c-22.781,0-41.322-18.537-41.322-41.322V88.816c0-22.786,18.541-41.323,41.322-41.323h258.89c6.525,0,11.809-5.287,11.809-11.807 
              c0-6.521-5.281-11.807-11.809-11.807H64.936C29.137,23.88,0,53.01,0,88.815v258.891c0,35.806,29.137,64.936,64.936,64.936h258.89 
              c35.812,0,64.938-29.13,64.938-64.936V132.113C388.762,125.594,383.482,120.307,376.955,120.307z"
                      ></path>
                      <path
                        d="M420.654,14.931c-4.611-4.612-12.096-4.612-16.693,0l-237.24,237.228l-59.297-59.291
              c-4.611-4.611-12.084-4.611-16.695,0c-4.611,4.612-4.611,12.086,0,16.695l67.656,67.639c2.307,2.308,5.328,3.459,8.348,3.459 
              c3.021,0,6.043-1.151,8.348-3.459c0-0.006,0-0.012,0.012-0.018L420.654,31.625C425.266,27.017,425.266,19.539,420.654,14.931z"
                      ></path>
                    </g>
                  </g>
                </svg>
                Latest Technology Stack
              </li>
              <li>
                <svg
                  className="check-icon"
                  fill="#232b50"
                  version="1.1"
                  id="Capa_1"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="-42.41 -42.41 508.93 508.93"
                  xmlSpace="preserve"
                >
                  <g>
                    <g>
                      <path
                        d="M376.955,120.307c-6.514,0-11.807,5.286-11.807,11.807v215.593c0,22.785-18.539,41.322-41.322,41.322H64.936 
              c-22.781,0-41.322-18.537-41.322-41.322V88.816c0-22.786,18.541-41.323,41.322-41.323h258.89c6.525,0,11.809-5.287,11.809-11.807 
              c0-6.521-5.281-11.807-11.809-11.807H64.936C29.137,23.88,0,53.01,0,88.815v258.891c0,35.806,29.137,64.936,64.936,64.936h258.89 
              c35.812,0,64.938-29.13,64.938-64.936V132.113C388.762,125.594,383.482,120.307,376.955,120.307z"
                      ></path>
                      <path
                        d="M420.654,14.931c-4.611-4.612-12.096-4.612-16.693,0l-237.24,237.228l-59.297-59.291
              c-4.611-4.611-12.084-4.611-16.695,0c-4.611,4.612-4.611,12.086,0,16.695l67.656,67.639c2.307,2.308,5.328,3.459,8.348,3.459 
              c3.021,0,6.043-1.151,8.348-3.459c0-0.006,0-0.012,0.012-0.018L420.654,31.625C425.266,27.017,425.266,19.539,420.654,14.931z"
                      ></path>
                    </g>
                  </g>
                </svg>
                Trusted by Startups to Fortune 500
              </li>
              <li>
                <svg
                  className="check-icon"
                  fill="#232b50"
                  version="1.1"
                  id="Capa_1"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="-42.41 -42.41 508.93 508.93"
                  xmlSpace="preserve"
                >
                  <g>
                    <g>
                      <path
                        d="M376.955,120.307c-6.514,0-11.807,5.286-11.807,11.807v215.593c0,22.785-18.539,41.322-41.322,41.322H64.936 
              c-22.781,0-41.322-18.537-41.322-41.322V88.816c0-22.786,18.541-41.323,41.322-41.323h258.89c6.525,0,11.809-5.287,11.809-11.807 
              c0-6.521-5.281-11.807-11.809-11.807H64.936C29.137,23.88,0,53.01,0,88.815v258.891c0,35.806,29.137,64.936,64.936,64.936h258.89 
              c35.812,0,64.938-29.13,64.938-64.936V132.113C388.762,125.594,383.482,120.307,376.955,120.307z"
                      ></path>
                      <path
                        d="M420.654,14.931c-4.611-4.612-12.096-4.612-16.693,0l-237.24,237.228l-59.297-59.291
              c-4.611-4.611-12.084-4.611-16.695,0c-4.611,4.612-4.611,12.086,0,16.695l67.656,67.639c2.307,2.308,5.328,3.459,8.348,3.459 
              c3.021,0,6.043-1.151,8.348-3.459c0-0.006,0-0.012,0.012-0.018L420.654,31.625C425.266,27.017,425.266,19.539,420.654,14.931z"
                      ></path>
                    </g>
                  </g>
                </svg>
                Faster Time to Market with an Agile Approach
              </li>
              <li>
                <svg
                  className="check-icon"
                  fill="#232b50"
                  version="1.1"
                  id="Capa_1"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="-42.41 -42.41 508.93 508.93"
                  xmlSpace="preserve"
                >
                  <g>
                    <g>
                      <path
                        d="M376.955,120.307c-6.514,0-11.807,5.286-11.807,11.807v215.593c0,22.785-18.539,41.322-41.322,41.322H64.936 
              c-22.781,0-41.322-18.537-41.322-41.322V88.816c0-22.786,18.541-41.323,41.322-41.323h258.89c6.525,0,11.809-5.287,11.809-11.807 
              c0-6.521-5.281-11.807-11.809-11.807H64.936C29.137,23.88,0,53.01,0,88.815v258.891c0,35.806,29.137,64.936,64.936,64.936h258.89 
              c35.812,0,64.938-29.13,64.938-64.936V132.113C388.762,125.594,383.482,120.307,376.955,120.307z"
                      ></path>
                      <path
                        d="M420.654,14.931c-4.611-4.612-12.096-4.612-16.693,0l-237.24,237.228l-59.297-59.291
              c-4.611-4.611-12.084-4.611-16.695,0c-4.611,4.612-4.611,12.086,0,16.695l67.656,67.639c2.307,2.308,5.328,3.459,8.348,3.459 
              c3.021,0,6.043-1.151,8.348-3.459c0-0.006,0-0.012,0.012-0.018L420.654,31.625C425.266,27.017,425.266,19.539,420.654,14.931z"
                      ></path>
                    </g>
                  </g>
                </svg>
                Top-tier Data Security Protocols
              </li>
              <li>
                <svg
                  className="check-icon"
                  fill="#232b50"
                  version="1.1"
                  id="Capa_1"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="-42.41 -42.41 508.93 508.93"
                  xmlSpace="preserve"
                >
                  <g>
                    <g>
                      <path
                        d="M376.955,120.307c-6.514,0-11.807,5.286-11.807,11.807v215.593c0,22.785-18.539,41.322-41.322,41.322H64.936 
              c-22.781,0-41.322-18.537-41.322-41.322V88.816c0-22.786,18.541-41.323,41.322-41.323h258.89c6.525,0,11.809-5.287,11.809-11.807 
              c0-6.521-5.281-11.807-11.809-11.807H64.936C29.137,23.88,0,53.01,0,88.815v258.891c0,35.806,29.137,64.936,64.936,64.936h258.89 
              c35.812,0,64.938-29.13,64.938-64.936V132.113C388.762,125.594,383.482,120.307,376.955,120.307z"
                      ></path>
                      <path
                        d="M420.654,14.931c-4.611-4.612-12.096-4.612-16.693,0l-237.24,237.228l-59.297-59.291
              c-4.611-4.611-12.084-4.611-16.695,0c-4.611,4.612-4.611,12.086,0,16.695l67.656,67.639c2.307,2.308,5.328,3.459,8.348,3.459 
              c3.021,0,6.043-1.151,8.348-3.459c0-0.006,0-0.012,0.012-0.018L420.654,31.625C425.266,27.017,425.266,19.539,420.654,14.931z"
                      ></path>
                    </g>
                  </g>
                </svg>
                On-time Delivery, No Surprises
              </li>
            </ul>
          </div>
        </div>
        <div className="right-panel">
          <div className="stat-card">
            <h2 className="number orange">
              <h1>10</h1>
            </h2>
            <p className="label">Year in Business</p>
          </div>
          <div className="stat-card">
            <h2 className="number orange">
              <h1>500</h1>
            </h2>
            <p className="label">Apps Delivered</p>
          </div>

          <div className="stat-card">
            <h2 className="number orange">
              <h1>250</h1>
            </h2>
            <p className="label">Mobile App Developers</p>
          </div>
          <div className="stat-card">
            <h2 className="number orange">
              <h1>250</h1>
            </h2>
            <p className="label">Clients Worldwide</p>
          </div>
        </div>
      </div>

      <svg
        className="wave-svgupper"
        viewBox="0 0 4937 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="gradient-top" x1="0" x2="0" y1="1" y2="0">
            <stop stopColor="rgba(243, 244, 245, 1)" offset="0%" />
            <stop stopColor="rgba(243, 244, 245, 1)" offset="100%" />
          </linearGradient>
        </defs>
        <path
          fill="url(#gradient-top)"
          d="M0,0L34.3,0C68.6,0,137,0,206,8.3C274.3,17,343,33,411,35C480,37,549,23,617,15C685.7,7,754,3,823,8.3C891.4,13,960,27,1029,41.7C1097.1,57,1166,73,1234,66.7C1302.9,60,1371,30,1440,21.7C1508.6,13,1577,27,1646,33.3C1714.3,40,1783,40,1851,48.3C1920,57,1989,73,2057,81.7C2125.7,90,2194,90,2263,90C2331.4,90,2400,90,2469,75C2537.1,60,2606,30,2674,30C2742.9,30,2811,60,2880,71.7C2948.6,83,3017,77,3086,71.7C3154.3,67,3223,63,3291,61.7C3360,60,3429,60,3497,53.3C3565.7,47,3634,33,3703,35C3771.4,37,3840,53,3909,65C3977.1,77,4046,83,4114,85C4182.9,87,4251,83,4320,81.7C4388.6,80,4457,80,4526,81.7C4594.3,83,4663,87,4731,83.3C4800,80,4869,70,4903,65L4937.1,60L4937.1,100L0,100Z"
        />
      </svg>

      <div className="trusted-section">
        <h1 className="trusted-heading">Trusted by Global Enterprises</h1>
        <p className="trusted-subtext">
          At Infoneo we our customers through agile deliveries and more
          simplified solutions.
        </p>
        <div className="trusted-logos">
          <div className="logo-card">
            <img src={pic1} />
          </div>
          <div className="logo-card">
            <img src={pic2} alt="Logo 2" />
          </div>
          <div className="logo-card">
            <img src={pic3} alt="Logo 3" />
          </div>
          <div className="logo-card">
            <img src={pic4} alt="Logo 4" />
          </div>
          <div className="logo-card">
            <img src={pic5} alt="Logo 5" />
          </div>
        </div>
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
      <div className="main-stack">
          <div className="stack1">
        <h2 className="stack2">Our Wide-ranging Technology Stack</h2>
        <p className="stack3">
          We deploy the newest development Technologies & Frameworks using a
          systematically-defined agile approach to build your scalable custom
          business applications in a timely manner. Our development team entails
          in-depth technology expertise and is perfectly competent to handle
          your simple to complex project requirements with absolute
          effortlessness.
        </p>

        <div className="stack4">
          <div className="stack5">
            <img
              src={img1}
              alt="PHP"
              style={{ height: "70px", marginBottom: "0.5rem" }}
            />
            <span
              style={{
                fontSize: "1rem",
                fontWeight: "500",
                color: "#4c4e54ff",
              }}
            >
              PHP
            </span>
          </div>
          <div className="stack5">
            <img
              src={img2}
              alt="Flutter"
              style={{ height: "70px", marginBottom: "0.5rem" }}
            />
            <span
              style={{
                fontSize: "1rem",
                fontWeight: "500",
                color: "#4c4e54ff",
              }}
            >
              Flutter
            </span>
          </div>
          <div className="stack5">
            <img
              src={img3}
              alt="React Js"
              style={{ height: "70px", marginBottom: "0.5rem" }}
            />
            <span
              style={{
                fontSize: "1rem",
                fontWeight: "500",
                color: "#4c4e54ff",
              }}
            >
              React Js
            </span>
          </div>
          <div className="stack5">
            <img
              src={img4}
              alt="Node JS"
              style={{ height: "70px", marginBottom: "0.5rem" }}
            />
            <span
              style={{
                fontSize: "1rem",
                fontWeight: "500",
                color: "#4c4e54ff",
              }}
            >
              Node JS
            </span>
          </div>
          <div className="stack5">
            <img
              src={img5}
              alt="Express JS"
              style={{ height: "70px", marginBottom: "0.5rem" }}
            />
            <span
              style={{
                fontSize: "1rem",
                fontWeight: "500",
                color: "#4c4e54ff",
              }}
            >
              Express JS
            </span>
          </div>
          <div className="stack5">
            <img
              src={img6}
              alt="Laravel"
              style={{ height: "70px", marginBottom: "0.5rem" }}
            />
            <span
              style={{
                fontSize: "1rem",
                fontWeight: "500",
                color: "#4c4e54ff",
              }}
            >
              Laravel
            </span>
          </div>
          <div className="stack5">
            <img
              src={img7}
              alt="Figma"
              style={{ height: "70px", marginBottom: "0.5rem" }}
            />
            <span
              style={{
                fontSize: "1rem",
                fontWeight: "500",
                color: "#4c4e54ff",
              }}
            >
              Figma
            </span>
          </div>
        </div>
      </div>
      </div>
      <ServicesSection />
      <div className="stages-section">
        <h1 className="section-title">Project Stages</h1>
        <p className="section-subtitle">
          We follow a well-defined development procedure to take an application
          from ideation to actualization, aiming to provide innovative app
          development solutions to our clients.
        </p>

        <div className="stages-container">
          <div className="stage-card">
            <div className="outer-icon">
              <div className="dots left-dot"></div>
              <div className="inner-icon">1</div>
              <div className="dots right-dot"></div>
            </div>
            <h3>Start & Discover Phase</h3>
            <p>
              Without a well-structured plan, the development of the application
              is worthless. Planning ascertains the strengths and weaknesses of
              a project, gives it a perfect start, and affects its growth
              positively.
            </p>
          </div>

          <div className="stage-card">
            <div className="outer-icon">
              <div className="dots left-dot"></div>
              <div className="inner-icon">2</div>
              <div className="dots right-dot"></div>
            </div>
            <h3>Requirement Analysis</h3>
            <p>
              This step is about analyzing the recital of the application at
              different stages and creating remarks on add-on necessities. The
              analysis is considered to be very significant for ensuring that
              the project progresses in the right direction.
            </p>
          </div>
          <div className="stage-card">
            <div className="outer-icon">
              <div className="dots left-dot"></div>
              <div className="inner-icon">3</div>
              <div className="dots right-dot"></div>
            </div>
            <h3>Design Specification</h3>
            <p>
              The next step after requirement analysis is designing, in which a
              structural design of the app is built. This step focuses on
              optimizing the usage of resources while ensuring to meet the time
              and budget specifications of the client.
            </p>
          </div>

          <div className="stage-card">
            <div className="outer-icon">
              <div className="dots left-dot"></div>
              <div className="inner-icon">4</div>
              <div className="dots right-dot"></div>
            </div>
            <h3>Development & Implementation</h3>
            <p>
              The real task of the app development starts here with data
              recording going on at the backdrop. Once the application is
              developed, the implementation phase begins, followed by a pilot
              study of the complete app to check if each step functions
              appropriately.
            </p>
          </div>
          <div className="stage-card">
            <div className="outer-icon">
              <div className="dots left-dot"></div>
              <div className="inner-icon">5</div>
              <div className="dots right-dot"></div>
            </div>
            <h3>Testing & Debugging</h3>
            <p>
              As the implementation phase ends, the product goes under testing
              where continuous debugging is done on various different test cases
              to identify errors and document bugs present in the application.
            </p>
          </div>

          <div className="stage-card">
            <div className="outer-icon">
              <div className="dots left-dot"></div>
              <div className="inner-icon">6</div>
              <div className="dots right-dot"></div>
            </div>

            <h3>Maintenance & Support</h3>
            <p>
              This is a continuous and repetitive process that aims to identify
              the updates required by the app to meet the advancements and
              changes occurring in the market. Full dedicated support is also
              provided to the clients when required.
            </p>
          </div>
        </div>
      </div>
      <div className="projects">
        <h1>Recent Projects</h1>
        <p>
          We follow a well-defined development procedure to take an application
          from ideation to actualization, aiming to provide innovative app
          development solutions to our clients.
        </p>
        <ProjectImage size="small" />
      </div>
      <div className="models">
        <h1 className="model-heading"> Engagement models</h1>
        <p>
          Explore our verstatile engagement models for seamless collaboration
          and project success
        </p>
        <div className="fourmodels">
          <div className="model1">
            <div className="model-text">
              <div className="line">
                <h1>Fixed Scope Fixed Price</h1>
              </div>
              <ul>
                <li>Predefined cost and timeline.</li>
                <li>No hidden charges.</li>
                <li>Best for small, well-defined projects.</li>
              </ul>
            </div>
          </div>
          <div className="model1">
            <div className="model-text">
              <div className="line">
                <h1>Time & Material</h1>
              </div>
              <ul>
                <li>Flexible pricing based on work.</li>
                <li>Full control over changes.</li>
                <li>Ideal for evolving projects.</li>
              </ul>
            </div>
          </div>
          <div className="model1">
            <div className="model-text">
              <div className="line">
                <h1>Dedicated Team</h1>
              </div>
              <ul>
                <li>Exclusive team for your project.</li>
                <li>Direct communication & control.</li>
                <li>Best for long-term projects.</li>
              </ul>
            </div>
          </div>
          <div className="model1">
            <div className="model-text">
              <div className="line">
                <h1>Offshore Developers</h1>
              </div>
              <ul>
                <li>Cost-effective, high-quality work.</li>
                <li>Skilled developers as per needs.</li>
                <li>24/7 productivity with time zone advantage.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* <Industries/> */}
      <div ref={contactRef}>
        <Contact />
      </div>
    </div>
  );
}
export default Home;
