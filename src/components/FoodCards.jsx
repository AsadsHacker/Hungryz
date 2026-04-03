import React from 'react';
import './FoodCards.css';

const FoodCards = () => {
  const foods = [
    {
      id: 1,
      name: "Chicken Burger",
      description: "Juicy chicken patty with fresh veggies and special sauce.",
      price: "$3.50",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 2,
      name: "Chicken Pizza",
      description: "Crispy crust with loaded chicken, mozzarella, and herbs.",
      price: "$3.50",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 3,
      name: "Chicken Rice",
      description: "Aromatic rice served with tender, spiced roasted chicken.",
      price: "$4.50",
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 4,
      name: "Special Dessert",
      description: "Sweet and creamy delight to perfectly end your meal.",
      price: "$2.50",
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=300"
    }
  ];

  return (
    <section className="food-section" id="menu">
      <div className="app-container">
        <div className="section-header">
          <h2 className="section-title">Our Regular Food</h2>
          <p className="section-subtitle">These are our delicious selections for your daily cravings.</p>
        </div>
        
        <div className="food-cards-grid">
          {foods.map((food) => (
            <div className="food-card" key={food.id}>
              <div className="food-img-wrapper">
                <img src={food.image} alt={food.name} className="food-img" />
              </div>
              <div className="food-card-content">
                <h3 className="food-name">{food.name}</h3>
                <p className="food-desc">{food.description}</p>
                <div className="food-footer">
                  <span className="food-price">{food.price}</span>
                  <button className="btn-primary buy-btn">Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodCards;
