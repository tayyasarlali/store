import Link from 'next/link'
import Image from 'next/image'
import { products } from '../lib/products'

interface Product {
  id: number
  name: string
  slug: string
  category: string
  price: number
  image: string
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="flex flex-col items-center p-3 border rounded shadow hover:shadow-lg transition">
      <Image src={product.image} alt={product.name} width={200} height={200} />
      <h3 className="mt-2 text-lg font-semibold">{product.name}</h3>
      <p className="text-gray-600 dark:text-gray-300">${product.price}</p>
      <Link href={`/products/${product.slug}`} className="mt-2 text-blue-500 underline">
        View Details
      </Link>
    </div>
  )
}

