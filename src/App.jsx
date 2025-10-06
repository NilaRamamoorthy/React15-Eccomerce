import React, { useState } from "react";
import Filters from "./components/Filters";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./index.css";

const App = () => {
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState(1000);
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 1200, image: "https://dummyimage.com/400x300/000/fff&text=Laptop" },
    { id: 2, name: "T-Shirt", category: "Clothing", price: 30, image: "https://dummyimage.com/400x300/222/fff&text=T-Shirt" },
    { id: 3, name: "Coffee Maker", category: "Home", price: 80, image: "https://dummyimage.com/400x300/333/fff&text=Coffee+Maker" },
    { id: 4, name: "Smartphone", category: "Electronics", price: 999, image: "https://dummyimage.com/400x300/555/fff&text=Smartphone" },
    { id: 5, name: "Jeans", category: "Clothing", price: 60, image: "https://dummyimage.com/400x300/777/fff&text=Jeans" },
    { id: 6, name: "Vacuum Cleaner", category: "Home", price: 150, image: "https://dummyimage.com/400x300/999/fff&text=Vacuum+Cleaner" },
  ];

  const filteredProducts = products.filter(
    (product) =>
      (category === "All" || product.category === category) &&
      product.price <= priceRange
  );

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="text-center mb-6">
        <h1 className="text-3xl font-bold text-blue-600"> E-Commerce Store</h1>
      </header>

      <Filters
        category={category}
        setCategory={setCategory}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
      />

      <ProductList products={filteredProducts} addToCart={addToCart} />
      <Cart cart={cart} removeFromCart={removeFromCart} />
    </div>
  );
};

export default App;
