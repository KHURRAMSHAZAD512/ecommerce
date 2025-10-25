"use client";

import { useState } from "react";
import Link from "next/link";

// ✅ Demo cart products (with .jpg images)
const demoProducts = [
  {
    id: "1",
    name: "Leather Jacket",
    price: 120,
    image: "/g.jpg",
  },
  {
    id: "2",
    name: "Smart Watch",
    price: 150,
    image: "/b.jpg",
  },
];

const CartPage = () => {
  const [cart, setCart] = useState(demoProducts);

  const removeItem = (id: string) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="px-6 md:px-12 py-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-center text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="space-y-6 max-w-3xl mx-auto">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white shadow-md p-4 rounded-xl"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md border"
                />
                <div>
                  <h2 className="font-semibold text-lg">{item.name}</h2>
                  <p className="text-gray-600">${item.price}</p>
                </div>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                className="text-red-500 font-medium hover:text-red-600"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="flex justify-between items-center mt-10 bg-white shadow p-5 rounded-xl">
            <p className="text-xl font-semibold">
              Total:{" "}
              <span className="text-blue-600 font-bold">${total.toFixed(2)}</span>
            </p>
            <Link
              href="/checkout"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
