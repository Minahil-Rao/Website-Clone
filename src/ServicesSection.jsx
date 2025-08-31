import image1 from "./assets/image1.webp";
import image2 from "./assets/image2.webp";
import image3 from "./assets/image3.webp";
import image4 from "./assets/image4.webp";
import image5 from "./assets/image5.webp";
import image6 from "./assets/image6.webp";
import image7 from "./assets/image7.webp";
import image8 from "./assets/image8.webp";
import image9 from "./assets/image9.webp";
import image10 from "./assets/image10.webp";
import image11 from "./assets/image11.webp";
import image12 from "./assets/image12.webp";
import image13 from "./assets/image13.webp";
import image14 from "./assets/image14.webp";
import image15 from "./assets/image15.webp";
import download from "./assets/download.png";
import { useState, useRef,useEffect } from 'react';
import './ServicesSection.css';

const ServicesSection = () => {
  const headingRef = useRef(null);
  const [showAll, setShowAll] = useState(false);

  const serviceData = [
    { title: 'Generative AI', img: image1 },
    { title: 'Mobile App Development', img: image2 },
    { title: 'Staff Augmentation', img: image3 },
    { title: 'DevOps', img: image4 },
    { title: 'UI/UX Design', img: image5 },
    { title: 'Web Development', img: image6 },
    { title: ' Custome Software Development', img: image7 },
    { title: 'Data Analytics & Insights', img: image8 },
    { title: 'Cloud Maintainance & Integration', img: image9 },
    { title: 'Qaulity Assurance', img: image10 },
    { title: 'SaaS', img: image11 },
    { title: 'E-commerce', img: image12 },
    { title: 'Design and Development', img: image13 },
    { title: 'Maintainance & Support', img: image14 },
    { title: 'Automation and Apps', img: image15 },
  ];

  const displayedServices = showAll ? serviceData : serviceData.slice(0, 3);
  const handleToggle = () => {
    if (showAll && headingRef.current) {
      headingRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    setShowAll(!showAll);
  };
  return (
    <div className="serve">
    <img src={download} className='dotted-line'></img>
    <div className="services-section">
      
      <h1 className="services-heading" ref={headingRef}>
        DevSpots Services to Transform Your Business
      </h1>

      <div className={`services-cards ${showAll ? 'expand' : 'collapse'}`}>
        {displayedServices.map((service, index) => (
          <div className="service-card" key={index}>
            <div className={`image-wrapper ${!showAll && index < 3 ? 'cropped' : ''}`}>
            <img src={service.img} alt={service.title} />
            </div>
            <h2>{service.title}</h2>
          </div>
        ))}
      </div>

      <div className="button-wrapper">
        <button className="toggle-btn" onClick={handleToggle}>
            {showAll ? 'View Less' : 'View More'}
          </button>
      </div>
    </div>
    <img src={download} className='dotted-line'></img>
    </div>
    
  );
};

export default ServicesSection;
