"use client"

import Link from "next/link"
import { useCart } from "@/context/CartContext"

export default function Navbar() {
  const { cart } = useCart()

  const totalItems = cart.reduce(
    (acc, item) => acc + Number(item.quantity),
    0
  )

  return (
    <div className="flex justify-between items-center px-6 py-4 bg-white shadow sticky top-0 z-50">

      {/* LOGO */}
      <Link href="/" className="text-2xl font-bold text-pink-600">
        Shop
      </Link>

      {/* NAV LINKS */}
      <div className="flex items-center gap-6">

        <Link href="/" className="hover:text-pink-500">
          Home
        </Link>

        <Link href="/cart" className="font-semibold">
          🛒 Cart ({totalItems})
        </Link>

      </div>

    </div>
  )
}