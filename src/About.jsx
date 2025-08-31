import t1 from "./assets/t1.png";
import t2 from "./assets/t2.png";
import t3 from "./assets/t3.png";
import t4 from "./assets/t4.png";
import "./about.css";
import Contact from "./Contact";
import { useRef, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function About() {
  const contactRef = useRef(null);
  useEffect(() => {
    const scrollToContact = () => {
      contactRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("scrollToContact", scrollToContact);
    return () => window.removeEventListener("scrollToContact", scrollToContact);
  }, []);
  const teamMembers = [
    {
      image: t1,
      firstName: "Muhammad Usama",
      lastName: "Tahir",
      role: "Backend Developer",
    },
    {
      image: t2,
      firstName: "Muhammad",
      lastName: "Furqan",
      role: "Frontend Developer,UI/UX Designer",
    },
    {
      image: t3,
      firstName: "Shahzaib",
      lastName: "Qasim",
      role: "MERN Stack Developer",
    },
    {
      image: t4,
      firstName: "Ahmad",
      lastName: "Asghar",
      role: "Flutter Developer",
    },
  ];

  const settings = {
    infinite: true,
    speed: 400,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
    pauseOnHover: true,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
        },
      },
    ],
  };

  return (
    <>
      <div className="about-container">
        <div className="about1">
          <div className="heading">
            <h1>About Us</h1>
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
        <div className="main-about">
          <div className="about2">
          <div className="getintouch">
            <h1>Empowering Businesses, Inspiring Innovation</h1>
            <p>
              At DevSpots, we specialize in transforming businesses with
              enterprise-grade software solutions tailored to their needs. With
              a legacy of technical excellence, a global team of over 2,000
              experts, and a passion for innovation, we help organizations
              thrive in an ever-evolving digital landscape.
            </p>
            <div className="btn">Get in Touch</div>
          </div>
          <div className="info">
            <h1>Our Mission</h1>
            <div className="block">
              <div className="quote">
                <svg
                  className="quote-svg"
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  viewBox="0 0 16 14"
                  fill="none"
                >
                  <path
                    d="M14.5 7H12V5C12 3.89688 12.8969 3 14 3H14.25C14.6656 3 15 2.66563 15 2.25V0.75C15 0.334375 14.6656 0 14.25 0H14C11.2375 0 9 2.2375 9 5V12.5C9 13.3281 9.67188 14 10.5 14H14.5C15.3281 14 16 13.3281 16 12.5V8.5C16 7.67188 15.3281 7 14.5 7ZM5.5 7H3V5C3 3.89688 3.89688 3 5 3H5.25C5.66563 3 6 2.66563 6 2.25V0.75C6 0.334375 5.66563 0 5.25 0H5C2.2375 0 0 2.2375 0 5V12.5C0 13.3281 0.671875 14 1.5 14H5.5C6.32812 14 7 13.3281 7 12.5V8.5C7 7.67188 6.32812 7 5.5 7Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <p>
                To empower businesses with cutting-edge technology solutions,
                unlocking their growth potential by connecting them with
                passionate and skilled engineers.
              </p>
            </div>
          </div>
          <div className="info">
            <h1>Our Vision</h1>
            <div className="block">
              <div className="quote">
                <svg
                  className="quote-svg"
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  viewBox="0 0 16 14"
                  fill="none"
                >
                  <path
                    d="M14.5 7H12V5C12 3.89688 12.8969 3 14 3H14.25C14.6656 3 15 2.66563 15 2.25V0.75C15 0.334375 14.6656 0 14.25 0H14C11.2375 0 9 2.2375 9 5V12.5C9 13.3281 9.67188 14 10.5 14H14.5C15.3281 14 16 13.3281 16 12.5V8.5C16 7.67188 15.3281 7 14.5 7ZM5.5 7H3V5C3 3.89688 3.89688 3 5 3H5.25C5.66563 3 6 2.66563 6 2.25V0.75C6 0.334375 5.66563 0 5.25 0H5C2.2375 0 0 2.2375 0 5V12.5C0 13.3281 0.671875 14 1.5 14H5.5C6.32812 14 7 13.3281 7 12.5V8.5C7 7.67188 6.32812 7 5.5 7Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <p>
                At Devsinc, we envision transforming IT systems into smart,
                agile, and AI-driven digital assets. With a decade of expertise,
                we empower global clients through innovative, adaptive
                solutions, shaping a future where technology meets the dynamic
                demands of a connected world.
              </p>
            </div>
          </div>
          <div className="info">
            <h1>
              Our <span className="color">Values</span>
            </h1>
            <div className="values-section">
              <div className="value-box">
                <div className="top-line">
                  <div className="out">
                    <div className="circled">1</div>
                  </div>

                  <h3>Ship & Iterate</h3>
                </div>
                <p>
                  We move swiftly, refining our approach with every step to
                  maintain a leading edge.
                </p>
              </div>

              <div className="value-box">
                <div className="top-line">
                  <div className="out">
                    <div className="circled">2</div>
                  </div>
                  <h3>Trusted Pair of Hands</h3>
                </div>
                <p>
                  Dependable and steadfast, we are always there when it matters
                  most.
                </p>
              </div>

              <div className="value-box">
                <div className="top-line">
                  <div className="out">
                    <div className="circled">3</div>
                  </div>
                  <h3>Overdeliver on the Promise</h3>
                </div>
                <p>
                  Exceeding expectations is our standard, going beyond what’s
                  assured.
                </p>
              </div>

              <div className="value-box">
                <div className="top-line">
                  <div className="out">
                    <div className="circled">4</div>
                  </div>
                  <h3>Clear is Kind</h3>
                </div>
                <p>
                  Transparent, honest communication keeps everyone on the same
                  page.
                </p>
              </div>
            </div>
          </div>
          <div className="team-container">
            <h1 className="team-heading">Our Team</h1>
            <Slider {...settings}>
              {teamMembers.map((member, idx) => (
                <div className="team-member" key={idx}>
                  <img
                    src={member.image}
                    alt={`${member.firstName} ${member.lastName}`}
                    className="team-image"
                  />
                  <div className="name-role">
                    <h2 className="team-name">
                      {member.firstName}{" "}
                      <span className="highlight">{member.lastName}</span>
                    </h2>
                    <p className="team-role">{member.role}</p>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
        
      </div>
      <div ref={contactRef}>
        <Contact />
      </div>
        </div>
        
    </>
  );
}
export default About;
