import React, { useState, useEffect, useRef } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [activeFAQ, setActiveFAQ] = useState(null);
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Here you would typically send the data to a server
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: "What are your delivery hours?",
      answer: "We deliver 7 days a week from 10 AM to 11 PM"
    },
    {
      question: "How long does delivery take?",
      answer: "We guarantee delivery within 30 minutes"
    },
    {
      question: "Do you offer vegetarian options?",
      answer: "Yes! We have a wide range of vegetarian dishes"
    },
    {
      question: "Can I customize my order?",
      answer: "Absolutely! Just mention your preferences in the notes"
    },
    {
      question: "Do you cater for events?",
      answer: "Yes! Contact us for bulk orders and event catering"
    }
  ];

  const socialLinks = [
    { name: 'Instagram', icon: '📷', url: '#' },
    { name: 'Facebook', icon: '📘', url: '#' },
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'YouTube', icon: '📺', url: '#' }
  ];

  return (
    <div className="contact-page">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className={`hero-title ${visibleSections.has('hero') ? 'visible' : ''}`}>
              Contact Us
            </h1>
            <p className={`hero-subtitle ${visibleSections.has('hero') ? 'visible' : ''}`}>
              We'd Love to Hear From You
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section 
        ref={el => sectionRefs.current['contact-form'] = el}
        className={`contact-form-section ${visibleSections.has('contact-form') ? 'visible' : ''}`}
      >
        <div className="container">
          <div className="contact-content">
            {/* Left Column - Contact Info */}
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p className="contact-subtitle">
                Have a question or feedback? We are always here to help.
              </p>
              
              <div className="info-cards">
                <div className="info-card">
                  <div className="info-icon">📍</div>
                  <div className="info-content">
                    <h3>Address</h3>
                    <p>Block 5, Clifton, Karachi, Pakistan</p>
                  </div>
                </div>
                
                <div className="info-card">
                  <div className="info-icon">📞</div>
                  <div className="info-content">
                    <h3>Phone</h3>
                    <p>+92 300 1234567</p>
                  </div>
                </div>
                
                <div className="info-card">
                  <div className="info-icon">📧</div>
                  <div className="info-content">
                    <h3>Email</h3>
                    <p>hello@hungryz.com</p>
                  </div>
                </div>
                
                <div className="info-card">
                  <div className="info-icon">🕐</div>
                  <div className="info-content">
                    <h3>Hours</h3>
                    <p>Mon-Sun: 10:00 AM - 11:00 PM</p>
                  </div>
                </div>
              </div>
              
              <div className="social-links">
                <h3>Follow Us</h3>
                <div className="social-icons">
                  {socialLinks.map((social, index) => (
                    <a 
                      key={index} 
                      href={social.url} 
                      className="social-icon"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="contact-form-wrapper">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Full Name"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email Address"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone Number"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Subject"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Message"
                    rows="5"
                    required
                  />
                </div>
                
                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Maps Section */}
      <section 
        ref={el => sectionRefs.current['maps'] = el}
        className={`maps-section ${visibleSections.has('maps') ? 'visible' : ''}`}
      >
        <div className="container">
          <div className="maps-content">
            <h2>Find Us Here</h2>
            <p className="maps-address">Block 5, Clifton, Karachi, Pakistan</p>
            <div className="map-placeholder">
              <div className="location-icon">📍</div>
              <p>Interactive Map</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section 
        ref={el => sectionRefs.current['faq'] = el}
        className={`faq-section ${visibleSections.has('faq') ? 'visible' : ''}`}
      >
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <button
                  className={`faq-question ${activeFAQ === index ? 'active' : ''}`}
                  onClick={() => toggleFAQ(index)}
                >
                  {faq.question}
                  <span className="faq-toggle">
                    {activeFAQ === index ? '−' : '+'}
                  </span>
                </button>
                <div className={`faq-answer ${activeFAQ === index ? 'active' : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
