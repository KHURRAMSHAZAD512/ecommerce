"use client";

import { ProductCard } from "@/components/ProductCard";

// ✅ Dummy product data with .jpg images
const products = [
  {
    id: 1,
    name: "Classic Leather Jacket",
    price: 120,
    image: "/g.jpg",
    description: "Stylish black leather jacket for all seasons.",
  },
  {
    id: 2,
    name: "Running Shoes",
    price: 80,
    image: "/b.jpg",
    description: "Lightweight and comfortable for daily workouts.",
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 150,
    image: "/khurram.jpg",
    description: "Track your fitness and notifications easily.",
  },
  {
    id: 4,
    name: "Noise Cancelling Headphones",
    price: 200,
    image: "/my.jpg",
    description: "Crystal clear sound with deep bass.",
  },
  {
    id: 5,
    name: "Casual Cotton Shirt",
    price: 45,
    image: "/own.jpg",
    description: "Soft and breathable fabric with a modern look.",
  },
  {
    id: 6,
    name: "Modern Backpack",
    price: 60,
    image: "/khurram.jpg",
    description: "Durable and waterproof with multiple pockets.",
  },
];

const ProductsPage = () => {
  return (
    <section className="px-6 md:px-12 py-10">
      <h1 className="text-3xl font-bold mb-6 text-center">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
};

export default ProductsPage;
