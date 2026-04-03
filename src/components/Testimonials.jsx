import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(window.innerWidth <= 768 ? 1 : 2);

  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150",
      text: "The food at Hungryz is absolutely amazing! Fresh ingredients and fast delivery every time."
    },
    {
      id: 2,
      name: "Ahmed Khan",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
      text: "Best chicken burger I have ever had. Will definitely order again and again!"
    },
    {
      id: 3,
      name: "Emily Rose",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
      text: "Incredible quality and taste. My whole family loves ordering from Hungryz."
    },
    {
      id: 4,
      name: "Usman Ali",
      image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150",
      text: "Fast delivery and the food was still hot when it arrived. Highly recommended!"
    },
    {
      id: 5,
      name: "Maria Garcia",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
      text: "The special dessert is to die for. Hungryz never disappoints with quality."
    },
    {
      id: 6,
      name: "Bilal Sheikh",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
      text: "Affordable prices with premium quality. Hungryz is my go-to food spot every week."
    }
  ];

  const totalPages = Math.ceil(reviews.length / cardsPerPage);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      const newCardsPerPage = window.innerWidth <= 768 ? 1 : 2;
      if (newCardsPerPage !== cardsPerPage) {
        setCardsPerPage(newCardsPerPage);
        setCurrentIndex(0); // Reset index on layout shift
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [cardsPerPage]);

  // Handle Auto-Slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % totalPages);
    }, 4000);
    return () => clearInterval(timer);
  }, [totalPages]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? totalPages - 1 : prevIndex - 1));
  };

  const goToSlide = (pageIndex) => {
    setCurrentIndex(pageIndex);
  };

  return (
    <section className="testimonials-section">
      <div className="app-container">
        <div className="section-header">
          <h2 className="section-title">WHAT OUR CUSTOMERS SAY</h2>
          <p className="section-subtitle">Real reviews from our happy and satisfied customers</p>
        </div>

        <div className="carousel-container">
          <button className="carousel-btn prev-btn" onClick={prevSlide} aria-label="Previous Reviews">
            <ChevronLeft size={24} />
          </button>

          <div className="carousel-viewport">
            <div 
              className="carousel-track" 
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {Array.from({ length: totalPages }).map((_, pageIndex) => (
                <div className="carousel-page" key={pageIndex}>
                  {reviews.slice(pageIndex * cardsPerPage, (pageIndex + 1) * cardsPerPage).map((review) => (
                    <div className="review-card" key={review.id}>
                      <div className="review-card-header">
                        <img src={review.image} alt={review.name} className="reviewer-img" />
                        <div>
                          <h3 className="reviewer-name">{review.name}</h3>
                          <div className="stars-container">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={16} fill="var(--primary-color)" color="var(--primary-color)" />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="review-text">"{review.text}"</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <button className="carousel-btn next-btn" onClick={nextSlide} aria-label="Next Reviews">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="carousel-dots">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button 
              key={idx} 
              className={`dot ${currentIndex === idx ? 'active' : ''}`}
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
