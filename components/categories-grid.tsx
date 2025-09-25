import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { categories } from "@/lib/product-data"

export function CategoriesGrid() {
  return (
    <section className="py-16 bg-surface">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-balance">Shop by Category</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {categories.slice(0, 9).map((category) => (
            <Link key={category.id} href={`/category/${category.id}`}>
              <Card className="category-card cursor-pointer hover:shadow-lg border-0 bg-card transition-all duration-200 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="font-semibold text-sm mb-2 text-balance">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.count} items</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
