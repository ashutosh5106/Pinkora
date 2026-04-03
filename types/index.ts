export type Product = {
  id: number
  title: string
  brand: string
  category: string
  price: number
  oldPrice: number
  rating: number
  reviews: number
  image: string
  badge?: string
  prime?: boolean
}