import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="p-5 text-center">
      <h1 className="mb-4 text-4xl font-bold">Welcome to My Store</h1>
      <p className="mb-6 text-gray-700 dark:text-gray-300">
        Browse our T-Shirts and Shoes collection!
      </p>
      <Link
        href="/products"
        className="px-6 py-3 text-white bg-blue-500 rounded hover:bg-blue-600 transition"
      >
        Shop Now
      </Link>
    </div>
  )
}
