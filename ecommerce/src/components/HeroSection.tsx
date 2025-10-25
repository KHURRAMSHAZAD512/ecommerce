"use client"

export const HeroSection = () => {
  return (
    <div className="relative bg-blue-600 text-white py-20 rounded-2xl overflow-hidden">
      <img
        src="/images/hero.jpg"
        alt="hero"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="relative z-10 text-center">
        <h1 className="text-4xl font-bold mb-4">Shop Smart. Live Better.</h1>
        <p className="max-w-xl mx-auto mb-6">
          Explore premium products with a seamless shopping experience.
        </p>
        <a
          href="/products"
          className="bg-white text-blue-600 px-6 py-3 rounded-md font-semibold"
        >
          Start Shopping
        </a>
      </div>
    </div>
  )
}
