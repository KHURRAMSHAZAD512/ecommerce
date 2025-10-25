"use client"
import Link from "next/link"

export const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-6 bg-white shadow-md sticky top-0 z-50">
      <Link href="/" className="text-2xl font-bold text-blue-600">
        NextCommerce
      </Link>
      <div className="space-x-6">
        <Link href="/products">Products</Link>
        <Link href="/cart">Cart</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  )
}
