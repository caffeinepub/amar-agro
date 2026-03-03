import { useState } from "react";
import { Pencil, Trash2, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { Product } from "@/backend";

interface AdminProductListProps {
  products: Product[];
  isLoading: boolean;
  onEdit: (product: Product) => void;
  onDelete: (id: bigint) => void;
  isDeleting?: boolean;
}

export default function AdminProductList({
  products,
  isLoading,
  onEdit,
  onDelete,
  isDeleting = false,
}: AdminProductListProps) {
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const handleDelete = async (id: bigint) => {
    setDeletingId(id);
    await onDelete(id);
    setDeletingId(null);
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-lg border border-border">
            <Skeleton className="h-12 w-12 rounded-lg" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3 w-1/4" />
            </div>
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-8 w-16" />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <Package className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
        <h3 className="font-heading text-lg font-semibold text-near-black mb-1">
          No Products Yet
        </h3>
        <p className="text-muted-foreground text-sm">
          Add your first product using the form above.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {products.map((product) => (
        <div
          key={String(product.id)}
          className="flex items-center gap-4 p-4 bg-white rounded-lg border border-border hover:border-forest-green/30 transition-colors"
        >
          {/* Image */}
          <div className="w-12 h-12 rounded-lg overflow-hidden bg-warm-cream flex-shrink-0">
            <img
              src={
                product.imageFilename
                  ? `/assets/generated/${product.imageFilename}`
                  : "/assets/generated/product-placeholder.dim_400x400.png"
              }
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "/assets/generated/product-placeholder.dim_400x400.png";
              }}
            />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-near-black text-sm truncate">{product.name}</h4>
            <div className="flex items-center gap-3 mt-0.5">
              <span className="text-xs text-muted-foreground">{product.category}</span>
              <span className="text-xs font-medium text-forest-green">
                ₹{product.price.toFixed(2)}/{product.unit}
              </span>
              <span className="text-xs text-muted-foreground">
                Stock: {Number(product.stockQuantity)}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(product)}
              className="border-forest-green text-forest-green hover:bg-forest-green hover:text-white h-8"
            >
              <Pencil className="h-3 w-3 mr-1" />
              Edit
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-destructive text-destructive hover:bg-destructive hover:text-white h-8"
                  disabled={isDeleting && deletingId === product.id}
                >
                  {isDeleting && deletingId === product.id ? (
                    <span className="h-3 w-3 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                  ) : (
                    <Trash2 className="h-3 w-3 mr-1" />
                  )}
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Product</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete "{product.name}"? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-destructive hover:bg-destructive/90"
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      ))}
    </div>
  );
}
