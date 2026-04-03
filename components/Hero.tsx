"use client"

import { useEffect, useState } from "react"

const slides = [
  {
    title: "🔥 Massive Deals on Electronics",
    sub: "Up to 60% off — Limited time only",
    bg: "bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-500",
  },
  {
    title: "👗 New Arrivals in Clothing",
    sub: "Fresh styles, unbeatable prices",
    bg: "bg-gradient-to-r from-pink-500 via-red-500 to-pink-400",
  },
  {
    title: "📚 Books for Every Reader",
    sub: "Millions of titles, delivered fast",
    bg: "bg-gradient-to-r from-teal-500 via-green-400 to-teal-300",
  },
]

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-[300px] overflow-hidden">
      <div
        className="flex transition-transform duration-500 h-full"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((s, i) => (
          <div
            key={i}
            className={`min-w-full flex items-center justify-center text-center ${s.bg}`}
          >
            <div className="text-white">
              <h1 className="text-3xl font-bold mb-2">{s.title}</h1>
              <p className="mb-4">{s.sub}</p>
              <button className="bg-white text-pink-600 px-6 py-2 rounded font-semibold">
                Shop Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}