"use client"

import Image from "next/image"
import { useCart } from "@/context/CartContext"

export default function CartPage() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart()

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <div className="bg-gray-100 min-h-screen p-6">

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

        {/* LEFT - CART ITEMS */}
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow">

          <h1 className="text-2xl font-bold mb-6">
            Shopping Cart
          </h1>

          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 border-b py-4"
              >
                {/* IMAGE */}
                <div className="relative w-[120px] h-[120px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain"
                  />
                </div>

                {/* INFO */}
                <div className="flex flex-col flex-1">
                  <h2 className="font-semibold">
                    {item.title}
                  </h2>

                  <p className="text-green-600 text-sm">
                    In Stock
                  </p>

                  <p className="font-bold mt-1">
                    ₹{item.price}
                  </p>

                  {/* QUANTITY */}
                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-3 py-1 border rounded"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-3 py-1 border rounded"
                    >
                      +
                    </button>
                  </div>

                  {/* REMOVE */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm mt-2"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT - SUMMARY */}
        <div className="bg-white p-6 rounded-xl shadow h-fit">

          <h2 className="text-lg font-semibold mb-4">
            Order Summary
          </h2>

          <p className="mb-2">
            Items: {cart.length}
          </p>

          <p className="text-xl font-bold mb-4">
            Total: ₹{total}
          </p>

          <button className="w-full bg-yellow-400 hover:bg-yellow-500 py-2 rounded font-semibold">
            Proceed to Checkout
          </button>
        </div>

      </div>
    </div>
  )
}