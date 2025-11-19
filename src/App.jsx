import React from 'react'
import MenuItem from './MenuItem'

export default function App() {
  const mainCourses = [
    { name: "Paneer Butter Masala", category: "Main Course", price: 180, description: "Creamy paneer curry", isVegetarian: true },
    { name: "Chicken Biryani", category: "Main Course", price: 220, description: "Spicy hyderabadi biryani", isVegetarian: false },
    { name: "Veg Fried Rice", category: "Main Course", price: 150, description: "Chinese style rice", isVegetarian: true },
    { name: "Fish Curry", category: "Main Course", price: 250, description: "Traditional spicy curry", isVegetarian: false }
  ];

  const desserts = [
    { name: "Gulab Jamun", category: "Dessert", price: 80, description: "Sweet milk dumplings", isVegetarian: true },
    { name: "Ice Cream", category: "Dessert", price: 90, description: "Vanilla ice cream scoop", isVegetarian: true },
    { name: "Brownie", category: "Dessert", price: 120, description: "Warm chocolate brownie", isVegetarian: true }
  ];

  const totalItems = mainCourses.length + desserts.length;

  return (
    <div>
      <header>
        <h1>The Food Palace</h1>
        <p>Delicious Food, Made Fresh Daily</p>
      </header>

      <h2>Main Courses</h2>
      {mainCourses.map((item, index) => (
        <MenuItem key={index} {...item} />
      ))}

      <h2>Desserts</h2>
      {desserts.map((item, index) => (
        <MenuItem key={index} {...item} />
      ))}

      <section>
        <h3>Restaurant Info</h3>
        <p>Total Items: {totalItems}</p>
        <p>Open Daily: 11 AM - 10 PM</p>
        <p>Contact: +91 9876543210</p>
      </section>

      <footer>
        <p>© 2025 The Food Palace</p>
      </footer>
    </div>
  );
}
