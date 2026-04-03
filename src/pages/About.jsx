import React, { useState, useEffect, useRef } from 'react';
import './About.css';

const About = () => {
  const [counters, setCounters] = useState({
    customers: 0,
    menuItems: 0,
    chefs: 0,
    years: 0
  });
  
  const [visibleSections, setVisibleSections] = useState(new Set());
  const sectionRefs = useRef({});

  useEffect(() => {
    const handleScroll = () => {
      const newVisibleSections = new Set();
      
      Object.keys(sectionRefs.current).forEach(key => {
        const ref = sectionRefs.current[key];
        if (ref) {
          const rect = ref.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.8) {
            newVisibleSections.add(key);
          }
        }
      });
      
      setVisibleSections(prev => new Set([...prev, ...newVisibleSections]));
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (visibleSections.has('stats')) {
      const timer = setTimeout(() => {
        const duration = 2000;
        const steps = 60;
        const stepTime = duration / steps;
        let currentStep = 0;

        const interval = setInterval(() => {
          currentStep++;
          const progress = currentStep / steps;
          
          setCounters({
            customers: Math.floor(50000 * progress),
            menuItems: Math.floor(100 * progress),
            chefs: Math.floor(15 * progress),
            years: Math.floor(5 * progress)
          });

          if (currentStep >= steps) {
            clearInterval(interval);
            setCounters({
              customers: 50000,
              menuItems: 100,
              chefs: 15,
              years: 5
            });
          }
        }, stepTime);

        return () => clearInterval(interval);
      }, 200);
    }
  }, [visibleSections]);

  const teamMembers = [
    {
      name: "Chef Ahmad Raza",
      role: "Head Chef",
      experience: "15 years experience",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Chef Sara Malik",
      role: "Pastry Chef",
      experience: "8 years experience",
      image: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Chef Bilal Hassan",
      role: "Grill Master",
      experience: "10 years experience",
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className={`hero-title ${visibleSections.has('hero') ? 'visible' : ''}`}>
              About Us
            </h1>
            <p className={`hero-subtitle ${visibleSections.has('hero') ? 'visible' : ''}`}>
              Our Story, Our Passion, Our Food
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section 
        ref={el => sectionRefs.current['story'] = el}
        className={`story-section ${visibleSections.has('story') ? 'visible' : ''}`}
      >
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>We Are HUNGRYZ</h2>
              <p>
                Founded in 2018 in Karachi, Hungryz started as a small food stall with a big dream — to serve the most delicious, freshest food to every hungry soul in the city. Today we are proud to serve thousands of happy customers daily with love in every bite.
              </p>
            </div>
            <div className="story-image">
              <img 
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80" 
                alt="Restaurant Interior"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section 
        ref={el => sectionRefs.current['values'] = el}
        className={`values-section ${visibleSections.has('values') ? 'visible' : ''}`}
      >
        <div className="container">
          <h2 className="section-title">What We Stand For</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🌿</div>
              <h3>Fresh Ingredients</h3>
              <p>We source only the freshest locally grown ingredients every single day</p>
            </div>
            <div className="value-card">
              <div className="value-icon">❤️</div>
              <h3>Made With Love</h3>
              <p>Every dish is prepared with passion and care by our expert chefs</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🚀</div>
              <h3>Fast Delivery</h3>
              <p>We guarantee your food arrives hot and fresh within 30 minutes</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Numbers */}
      <section 
        ref={el => sectionRefs.current['stats'] = el}
        className={`stats-section ${visibleSections.has('stats') ? 'visible' : ''}`}
      >
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">{counters.customers.toLocaleString()}+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{counters.menuItems}+</div>
              <div className="stat-label">Menu Items</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{counters.chefs}+</div>
              <div className="stat-label">Expert Chefs</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{counters.years}</div>
              <div className="stat-label">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section 
        ref={el => sectionRefs.current['team'] = el}
        className={`team-section ${visibleSections.has('team') ? 'visible' : ''}`}
      >
        <div className="container">
          <h2 className="section-title">The People Behind HUNGRYZ</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-experience">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission Banner */}
      <section 
        ref={el => sectionRefs.current['mission'] = el}
        className={`mission-section ${visibleSections.has('mission') ? 'visible' : ''}`}
      >
        <div className="mission-overlay">
          <div className="container">
            <div className="mission-content">
              <blockquote className="mission-quote">
                "Our mission is simple — feed people good food and make them smile."
              </blockquote>
              <p className="mission-subtext">
                Every dish tells a story. Every bite creates a memory.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
