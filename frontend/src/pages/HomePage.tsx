import { useState, useRef } from "react";
import Hero from "@/components/Hero";
import CategoryTabs from "@/components/CategoryTabs";
import ProductGrid from "@/components/ProductGrid";
import { useGetAllProducts } from "@/hooks/useQueries";
import type { Product } from "@/backend";

interface HomePageProps {
  onAddToCart: (product: Product) => void;
}

export default function HomePage({ onAddToCart }: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const productsRef = useRef<HTMLDivElement>(null);

  const { data: allProducts = [], isLoading, error } = useGetAllProducts();

  const filteredProducts =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  const handleShopNow = () => {
    productsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col">
      <Hero onShopNow={handleShopNow} />

      {/* Features Strip */}
      <section className="bg-forest-green text-white py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl">🌱</span>
              <span className="text-sm font-semibold">100% Genuine</span>
              <span className="text-xs opacity-80">Certified Products</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl">🚚</span>
              <span className="text-sm font-semibold">Fast Delivery</span>
              <span className="text-xs opacity-80">Across Gujarat</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl">💰</span>
              <span className="text-sm font-semibold">Best Prices</span>
              <span className="text-xs opacity-80">Farmer-Friendly</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl">📞</span>
              <span className="text-sm font-semibold">Expert Support</span>
              <span className="text-xs opacity-80">Always Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section ref={productsRef} id="products" className="py-12 bg-warm-cream">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-near-black mb-2">
              Our Products
            </h2>
            <p className="text-muted-foreground text-lg">
              Premium agricultural supplies for every farming need
            </p>
          </div>

          <CategoryTabs
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          {error ? (
            <div className="text-center py-16">
              <p className="text-destructive text-lg">
                Failed to load products. Please try again later.
              </p>
            </div>
          ) : (
            <ProductGrid
              products={filteredProducts}
              isLoading={isLoading}
              onAddToCart={onAddToCart}
            />
          )}
        </div>
      </section>
    </div>
  );
}
