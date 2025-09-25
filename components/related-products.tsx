import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProductCard } from "@/components/product-card"
import { getRelatedProducts } from "@/lib/product-data"

interface RelatedProductsProps {
  productId: number
}

export function RelatedProducts({ productId }: RelatedProductsProps) {
  const relatedProducts = getRelatedProducts(productId, 4)

  if (relatedProducts.length === 0) {
    return null
  }

  return (
    <section className="mt-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Related Products</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
