"use client"

import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { products } from "@/data/products"
import { useCart } from "@/context/CartContext"

export default function ProductDetails() {
  const { id } = useParams()
  const router = useRouter()
  const { addToCart } = useCart()

  const product = products.find((p) => p.id === Number(id))

  if (!product) return <div>Not found</div>

  const handleAdd = () => {
    addToCart(product)
    router.push("/cart")
  }

  return (
    <div className="p-6">
      <div className="grid md:grid-cols-2 gap-6">

        <div className="relative h-[400px]">
          <Image src={product.image} alt={product.title} fill className="object-contain" />
        </div>

        <div>
          <h1 className="text-2xl font-bold">{product.title}</h1>
          <p className="text-xl mt-2">₹{product.price}</p>

          <button
            onClick={handleAdd}
            className="mt-4 bg-yellow-400 px-6 py-2 rounded"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  )
}