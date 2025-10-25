"use client"

import { useParams } from "next/navigation"
import products from "@/data/products"
import Link from "next/link"

const ProductDetailPage = () => {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)

  if (!product) {
    return <div className="p-10 text-center">Product not found</div>
  }

  return (
    <div className="px-6 md:px-12 py-10 flex flex-col md:flex-row gap-10">
      <img
        src={product.image}
        alt={product.name}
        className="w-full md:w-1/2 h-80 object-cover rounded-xl"
      />
      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-3">{product.name}</h1>
        <p className="text-gray-600 mb-4">{product.description}</p>
        <p className="text-2xl font-semibold mb-6">${product.price}</p>
        <Link
          href="/cart"
          className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700"
        >
          Add to Cart
        </Link>
      </div>
    </div>
  )
}

export default ProductDetailPage
