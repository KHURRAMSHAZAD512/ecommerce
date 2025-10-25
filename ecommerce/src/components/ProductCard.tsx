"use client";

import Image from "next/image";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

export const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="border rounded-2xl shadow hover:shadow-lg transition p-4 bg-white">
      <div className="w-full h-64 relative mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover rounded-xl"
        />
      </div>
      <h2 className="text-xl font-semibold">{product.name}</h2>
      <p className="text-gray-500 text-sm mb-2">{product.description}</p>
      <p className="text-lg font-bold text-blue-600">${product.price}</p>
      <button className="mt-3 w-full bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition">
        Add to Cart
      </button>
    </div>
  );
};
