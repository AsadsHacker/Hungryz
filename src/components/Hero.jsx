import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="app-container">
        <div className="hero-content">
          {/* Left Column */}
          <div className="hero-text-content">
            <div className="badge">
              <span className="badge-text">Hungry?</span>
            </div>
            
            <h1 className="hero-title">
              JUST COME TO <span className="text-highlight">HUNGRYZ</span> & ORDER
            </h1>
            
            <p className="hero-subtitle">
              Experience the best culinary delights prepared with fresh, premium ingredients. Satisfy your cravings with our delicious and diverse menu.
            </p>
            
            <div className="hero-actions">
              <button className="btn-primary">Order Now</button>
              <button className="btn-outline border-none flex-center gap-2">
                Explore More <span>→</span>
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="hero-visuals">
            <div className="visuals-container">
              {/* Main Background Circle */}
              <div className="bg-circle"></div>
              
              {/* Leaves Decoration (Using basic CSS shapes or small img) */}
              <img src="https://images.unsplash.com/photo-1620189507192-68309c04c4d0?auto=format&fit=crop&q=80&w=150" alt="leaf" className="leaf leaf-1" />
              <img src="https://images.unsplash.com/photo-1620189507192-68309c04c4d0?auto=format&fit=crop&q=80&w=150" alt="leaf" className="leaf leaf-2" />
              
              {/* Floating Small Food Images */}
              <div className="floating-img floating-1">
                <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=200" alt="food bowl" />
              </div>
              <div className="floating-img floating-2">
                <img src="https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&q=80&w=200" alt="salad" />
              </div>

              {/* Main Food Bowl */}
              <div className="main-food-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800" 
                  alt="Delicious salad bowl" 
                  className="main-food-img"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
