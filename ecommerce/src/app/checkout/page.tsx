"use client"

import { useState } from "react"

const CheckoutPage = () => {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold mb-4">Thank you for your purchase!</h1>
        <p>Your order has been placed successfully.</p>
      </div>
    )
  }

  return (
    <div className="px-6 md:px-12 py-10 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Checkout</h1>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow">
        <input
          type="text"
          placeholder="Full Name"
          required
          className="w-full border rounded-md p-3"
        />
        <input
          type="email"
          placeholder="Email"
          required
          className="w-full border rounded-md p-3"
        />
        <input
          type="text"
          placeholder="Shipping Address"
          required
          className="w-full border rounded-md p-3"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700"
        >
          Place Order
        </button>
      </form>
    </div>
  )
}

export default CheckoutPage
