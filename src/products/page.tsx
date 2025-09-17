import ProductCard from "../app/components/productcard"
import { products } from "../app/lib/products"



export default function ProductsPage() {
  return (
    <div className="p-5">
      <h2 className="mb-5 text-3xl font-bold">Products</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
