"use client"

import { HeroSection } from "@/components/HeroSection"
import { FeatureGrid } from "@/components/FeatureGrid"
import { ProductCard } from "@/components/ProductCard"
import products from "@/data/products"

const Home = () => {
  return (
    <div className="px-6 md:px-12 py-8">
      <HeroSection />
      <FeatureGrid />
      <h2 className="text-2xl font-semibold mt-10 mb-6 text-center">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.slice(0, 6).map((p) => (
          <ProductCard key={p.id} product={{ ...p, id: Number(p.id) }} />
        ))}
      </div>
    </div>
  )
}

export default Home
