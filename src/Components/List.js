import React from 'react';
import './List.css';

const products = [
  {
    name: "Product A",
    description: "This is product A description."
    
  },
  {
    name: "Product B",
    description: "This is product B description."
    
  },
  {
    name: "Product C",
    description: "This is product C description."
   
  }
];

const List = () => {
  return (
    <section className="list">
      <h2>Our Products</h2>
      <div className="product-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            
            <h3>{item.name}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default List;
