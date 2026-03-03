import { useState } from "react";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/backend";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const categoryColors: Record<string, string> = {
  Seeds: "bg-green-100 text-green-800",
  Fertilizers: "bg-blue-100 text-blue-800",
  Pesticides: "bg-red-100 text-red-800",
  Tools: "bg-yellow-100 text-yellow-800",
  Grains: "bg-amber-100 text-amber-800",
};

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [quantity, setQuantity] = useState(0);

  const isOutOfStock = Number(product.stockQuantity) === 0;

  const imageUrl =
    !imgError && product.imageFilename
      ? `/assets/generated/${product.imageFilename}`
      : "/assets/generated/product-placeholder.dim_400x400.png";

  const handleAdd = () => {
    setQuantity((q) => q + 1);
    onAddToCart(product);
  };

  const handleIncrease = () => {
    setQuantity((q) => q + 1);
    onAddToCart(product);
  };

  const handleDecrease = () => {
    setQuantity((q) => Math.max(0, q - 1));
  };

  const badgeClass = categoryColors[product.category] || "bg-gray-100 text-gray-800";

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col border border-border/50">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-warm-cream">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          onError={() => setImgError(true)}
        />
        <span
          className={`absolute top-2 left-2 text-xs font-semibold px-2 py-1 rounded-full ${badgeClass}`}
        >
          {product.category}
        </span>
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-near-black text-sm font-bold px-3 py-1 rounded-full">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-heading font-semibold text-near-black text-base leading-tight mb-1 line-clamp-2">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-muted-foreground text-xs mb-3 line-clamp-2 flex-1">
            {product.description}
          </p>
        )}

        <div className="mt-auto">
          <div className="flex items-baseline gap-1 mb-3">
            <span className="text-xl font-bold text-forest-green font-heading">
              ₹{product.price.toFixed(2)}
            </span>
            <span className="text-xs text-muted-foreground">/ {product.unit}</span>
          </div>

          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-muted-foreground">
              Stock: {Number(product.stockQuantity)} {product.unit}
            </span>
          </div>

          {quantity === 0 ? (
            <Button
              className="w-full bg-forest-green hover:bg-forest-green/90 text-white"
              size="sm"
              onClick={handleAdd}
              disabled={isOutOfStock}
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </Button>
          ) : (
            <div className="flex items-center justify-between gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 border-forest-green text-forest-green hover:bg-forest-green hover:text-white"
                onClick={handleDecrease}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="font-semibold text-near-black min-w-[2rem] text-center">
                {quantity}
              </span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 border-forest-green text-forest-green hover:bg-forest-green hover:text-white"
                onClick={handleIncrease}
                disabled={isOutOfStock}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
