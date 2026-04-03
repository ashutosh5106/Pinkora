import Hero from "@/components/Hero"
import ProductCard from "@/components/ProductCard"
import { products } from "@/data/products"

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">

      {/* HERO */}
      <Hero />

      {/* SECTION */}
      < div className="max-w-7xl mx-auto px-6 py-8">

        {/* TITLE */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Featured Products
        </h1>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

      </div>

    </div>
  )
}