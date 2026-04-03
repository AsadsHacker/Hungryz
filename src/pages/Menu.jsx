import React, { useState } from 'react';
// Lucide icons removed due to library missing exports
import './Menu.css';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Burgers', 'Pizza', 'Rice', 'Desserts'];

  const menuItems = [
    // Burgers
    { id: 1, category: 'Burgers', name: 'Chicken Burger', price: 'Rs. 350', description: 'Crispy chicken patty with fresh lettuce and mayo.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80' },
    { id: 2, category: 'Burgers', name: 'Beef Burger', price: 'Rs. 400', description: 'Juicy beef patty with cheese, tomato, and pickles.', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80' },
    { id: 3, category: 'Burgers', name: 'Zinger Burger', price: 'Rs. 380', description: 'Spicy crispy fried chicken with zesty garlic sauce.', image: 'https://images.unsplash.com/photo-1610440042657-612c34d95e9f?auto=format&fit=crop&w=400&q=80' },
    { id: 4, category: 'Burgers', name: 'Double Smash Burger', price: 'Rs. 450', description: 'Double smashed beef patties with caramelized onions.', image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=400&q=80' },
    
    // Pizza
    { id: 5, category: 'Pizza', name: 'Chicken Pizza', price: 'Rs. 950', description: 'Classic chicken chunks with gooey melted cheese.', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80' },
    { id: 6, category: 'Pizza', name: 'BBQ Pizza', price: 'Rs. 1050', description: 'Smoky BBQ chicken, bell peppers, and rich sauce.', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80' },
    { id: 7, category: 'Pizza', name: 'Veggie Pizza', price: 'Rs. 850', description: 'Loaded with fresh olives, mushrooms, and bell peppers.', image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=400&q=80' },
    { id: 8, category: 'Pizza', name: 'Pepperoni Pizza', price: 'Rs. 1100', description: 'Loaded pepperoni slices on a crispy, authentic crust.', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=400&q=80' },
    
    // Rice
    { id: 9, category: 'Rice', name: 'Chicken Biryani', price: 'Rs. 450', description: 'Aromatic basmati rice cooked with spicy tender chicken.', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80' },
    { id: 10, category: 'Rice', name: 'Fried Rice', price: 'Rs. 350', description: 'Wok-tossed rice with fresh vegetables and soy sauce.', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=400&q=80' },
    { id: 11, category: 'Rice', name: 'White Chicken Rice', price: 'Rs. 380', description: 'Simple, comforting white rice served with seasoned chicken.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=80' },
    { id: 12, category: 'Rice', name: 'Karahi Rice', price: 'Rs. 500', description: 'Spicy chicken karahi mixed perfectly with fragrant rice.', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=400&q=80' },
    
    // Desserts
    { id: 13, category: 'Desserts', name: 'Special Dessert', price: 'Rs. 250', description: 'Our signature house-special creamy and sweet delight.', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80' },
    { id: 14, category: 'Desserts', name: 'Chocolate Cake', price: 'Rs. 300', description: 'Rich, moist chocolate cake slice with fudge icing.', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80' },
    { id: 15, category: 'Desserts', name: 'Ice Cream Sundae', price: 'Rs. 200', description: 'Vanilla scoops topped with chocolate syrup and cherries.', image: 'https://images.unsplash.com/photo-1551024506-0bc97380bb4f?auto=format&fit=crop&w=400&q=80' },
    { id: 16, category: 'Desserts', name: 'Gulab Jamun', price: 'Rs. 150', description: 'Traditional sweet dumplings soaked in warm sugar syrup.', image: 'https://images.unsplash.com/photo-1582515073490-3998188caa51?auto=format&fit=crop&w=400&q=80' }
  ];

  const deals = [
    {
      id: 1, 
      name: 'Family Deal', 
      items: 'Zinger Burger + 2 Chicken Pcs + 500ml Drink', 
      originalPrice: 'Rs. 3,000', 
      price: 'Rs. 2,500', 
      save: 'Rs. 500', 
      image: '/images/family_deal_combo_1775218378075.png'
    },
    {
      id: 2, 
      name: 'Pizza Combo', 
      items: 'Large BBQ Pizza + Garlic Bread + 1.5L Drink', 
      originalPrice: 'Rs. 2,200', 
      price: 'Rs. 1,800', 
      save: 'Rs. 400', 
      image: '/images/pizza_combo_deal_1775218481540.png'
    },
    {
      id: 3, 
      name: 'Rice Feast', 
      items: 'Chicken Biryani + Raita + Salad + 500ml Drink', 
      originalPrice: 'Rs. 1,100', 
      price: 'Rs. 900', 
      save: 'Rs. 200', 
      image: '/images/rice_feast_combo_1775218498203.png'
    }
  ];

  const chefs = [
    {
      id: 1, name: 'Chef Ahmad Raza', title: 'Head Chef', experience: '15 years experience', image: '/images/chef_ahmad_raza_1775218674567.png'
    },
    {
      id: 2, name: 'Chef Sara Malik', title: 'Pastry Chef', experience: '8 years experience', image: '/images/chef_sara_malik_1775218902381.png'
    },
    {
      id: 3, name: 'Chef Bilal Hassan', title: 'Grill Master', experience: '10 years experience', image: '/images/chef_bilal_hassan_1775218927618.png'
    }
  ];

  const filteredMenu = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <main className="menu-page">
      {/* Section 1: Menu Banner */}
      <section className="menu-banner">
        <div className="banner-overlay">
          <div className="app-container">
            <h1 className="banner-title">Our Menu</h1>
            <p className="banner-subtitle">Fresh, Delicious & Made with Love</p>
          </div>
        </div>
      </section>

      {/* Section 2: Category Filter + Menu Grid */}
      <section className="menu-grid-section">
        <div className="app-container">
          
          <div className="filter-container">
            {categories.map(category => (
              <button 
                key={category} 
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="menu-grid">
            {filteredMenu.map(item => (
              <div className="menu-card" key={item.id}>
                <div className="menu-card-img-wrapper">
                  <img src={item.image} alt={item.name} className="menu-card-img" />
                  <span className="category-pill">{item.category}</span>
                </div>
                <div className="menu-card-content">
                  <h3 className="menu-item-name">{item.name}</h3>
                  <p className="menu-item-desc">{item.description}</p>
                  <div className="menu-item-footer">
                    <span className="menu-item-price">{item.price}</span>
                    <button className="btn-primary add-cart-btn">Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Special Deals Banner */}
      <section className="special-deals-section">
        <div className="app-container">
          <div className="deals-header">
            <h2 className="deals-title">TODAY'S SPECIAL DEALS <span className="fire-emoji">🔥</span></h2>
            <p className="deals-subtitle">Grab them before they're gone!</p>
          </div>
          
          <div className="deals-grid">
            {deals.map(deal => (
              <div className="deal-card" key={deal.id}>
                <div className="deal-img-wrapper">
                  <img src={deal.image} alt={deal.name} className="deal-img" />
                  <div className="save-badge">Save {deal.save}</div>
                </div>
                <div className="deal-content">
                  <h3 className="deal-name">{deal.name}</h3>
                  <p className="deal-items">{deal.items}</p>
                  <div className="deal-pricing">
                    <span className="original-price">{deal.originalPrice}</span>
                    <span className="deal-price">{deal.price}</span>
                  </div>
                  <button className="btn-primary order-deal-btn">Order Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Our Chefs */}
      <section className="chefs-section">
        <div className="app-container">
          <div className="chefs-header">
            <h2 className="chefs-title">Meet Our Chefs</h2>
            <p className="chefs-subtitle">The talented team behind every delicious dish</p>
          </div>
          
          <div className="chefs-grid">
            {chefs.map(chef => (
              <div className="chef-card" key={chef.id}>
                <div className="chef-img-wrapper">
                  <img src={chef.image} alt={chef.name} className="chef-img" />
                </div>
                <div className="chef-content">
                  <h3 className="chef-name">{chef.name}</h3>
                  <p className="chef-title-role">{chef.title}</p>
                  <p className="chef-exp">{chef.experience}</p>
                  <div className="chef-socials">
                    <button className="chef-social-btn" aria-label="Instagram">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                    </button>
                    <button className="chef-social-btn" aria-label="Facebook">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
};

export default Menu;
