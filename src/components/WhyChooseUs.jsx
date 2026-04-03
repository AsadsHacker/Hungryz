import React from 'react';
import { Utensils, Award, Truck, Leaf, Clock, Tag } from 'lucide-react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const cards = [
    {
      id: 1,
      icon: <Utensils size={32} className="card-icon" />,
      title: "Serve Healthy Food",
      description: "We serve all healthy food here. You can choose any food you like."
    },
    {
      id: 2,
      icon: <Award size={32} className="card-icon" />,
      title: "Best Quality",
      description: "Our food quality is excellent. You will get exactly what you want here."
    },
    {
      id: 3,
      icon: <Truck size={32} className="card-icon" />,
      title: "Fast Delivery",
      description: "The main goal of our delivery man is to deliver orders quickly."
    },
    {
      id: 4,
      icon: <Leaf size={32} className="card-icon" />,
      title: "Fresh Ingredients",
      description: "We use only the freshest ingredients in every dish we prepare."
    },
    {
      id: 5,
      icon: <Clock size={32} className="card-icon" />,
      title: "24/7 Service",
      description: "We are available around the clock to serve you anytime you need."
    },
    {
      id: 6,
      icon: <Tag size={32} className="card-icon" />,
      title: "Affordable Prices",
      description: "Quality food at prices that won't break your budget."
    }
  ];

  return (
    <section className="why-choose-us-section" id="about">
      {/* Decorative leaf in top right */}
      <img 
        src="https://images.unsplash.com/photo-1620189507192-68309c04c4d0?auto=format&fit=crop&q=80&w=150" 
        alt="decorative leaf" 
        className="section-leaf-bg" 
      />

      <div className="app-container">
        <div className="section-header">
          <h2 className="section-title">WHY CHOOSE US?</h2>
          <p className="section-subtitle wcu-subtitle">
            You will choose us because you get the best quality food from us and we deliver fast.
          </p>
        </div>

        <div className="wcu-grid">
          {cards.map(card => (
            <div className="wcu-card" key={card.id}>
              <div className="icon-wrapper">
                {card.icon}
              </div>
              <h3 className="wcu-card-title">{card.title}</h3>
              <p className="wcu-card-desc">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
