"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Product } from "@/types"
import { useCart } from "@/context/CartContext"

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()
  const router = useRouter()

  const handleAdd = () => {
    console.log("ADDING:", product) // ✅ debug
    addToCart(product)

    // 👉 redirect so you SEE it working
    router.push("/cart")
  }

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden flex flex-col border">

      {/* CLICKABLE PRODUCT */}
      <Link href={`/product/${product.id}`}>
        <div className="relative h-[220px] w-full bg-gray-50 cursor-pointer">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-4"
          />
        </div>

        <div className="p-4">
          <p className="text-xs text-gray-500">{product.brand}</p>
          <h2 className="text-sm font-semibold text-gray-800 line-clamp-2">
            {product.title}
          </h2>
          <p className="text-lg font-bold mt-2">
            ₹{product.price}
          </p>
        </div>
      </Link>

      {/* ADD BUTTON */}
      <div className="p-4 pt-0 mt-auto">
        <button
          onClick={handleAdd}
          className="w-full bg-yellow-400 hover:bg-yellow-500 py-2 rounded-lg font-semibold"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}