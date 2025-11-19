import React from 'react';

export default function MenuItem({ name, category, price, description, isVegetarian }) {
  return (
    <div className="card">
      <h3>{name} {isVegetarian && <span className="veg">Vegetarian</span>}</h3>
      <p><strong>Category:</strong> {category}</p>
      <p><strong>Price:</strong> ₹{price}</p>
      <p>{description}</p>
    </div>
  );
}
