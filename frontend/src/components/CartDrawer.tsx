import { useState } from "react";
import { Minus, Plus, Trash2, ShoppingBag, CheckCircle } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { CartItem } from "@/hooks/useCart";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CartItem[];
  onUpdateQuantity: (productId: bigint, quantity: number) => void;
  onRemoveItem: (productId: bigint) => void;
  onClearCart: () => void;
  totalPrice: number;
}

export default function CartDrawer({
  open,
  onOpenChange,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  totalPrice,
}: CartDrawerProps) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
      setOrderPlaced(false);
      onOpenChange(false);
    }, 2500);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0">
        <SheetHeader className="px-6 py-4 border-b border-border">
          <SheetTitle className="font-heading text-xl flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-forest-green" />
            Your Cart
            {items.length > 0 && (
              <span className="text-sm font-normal text-muted-foreground ml-1">
                ({items.length} {items.length === 1 ? "item" : "items"})
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {orderPlaced ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6">
            <CheckCircle className="h-16 w-16 text-forest-green" />
            <h3 className="font-heading text-xl font-semibold text-near-black">
              Order Placed!
            </h3>
            <p className="text-muted-foreground text-center">
              Thank you for your order. We'll contact you shortly to confirm.
            </p>
            <p className="text-sm text-muted-foreground">
              📞 9979050060
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6">
            <ShoppingBag className="h-16 w-16 text-muted-foreground/30" />
            <h3 className="font-heading text-lg font-semibold text-near-black">
              Your cart is empty
            </h3>
            <p className="text-muted-foreground text-center text-sm">
              Add products from our catalog to get started.
            </p>
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-forest-green text-forest-green hover:bg-forest-green hover:text-white"
            >
              Browse Products
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6 py-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={String(item.product.id)} className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-warm-cream flex-shrink-0">
                      <img
                        src={
                          item.product.imageFilename
                            ? `/assets/generated/${item.product.imageFilename}`
                            : "/assets/generated/product-placeholder.dim_400x400.png"
                        }
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "/assets/generated/product-placeholder.dim_400x400.png";
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-near-black text-sm leading-tight line-clamp-2">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        ₹{item.product.price.toFixed(2)} / {item.product.unit}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6 border-forest-green text-forest-green hover:bg-forest-green hover:text-white"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.quantity - 1)
                          }
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-semibold min-w-[1.5rem] text-center">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6 border-forest-green text-forest-green hover:bg-forest-green hover:text-white"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.quantity + 1)
                          }
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-destructive hover:bg-destructive/10 ml-auto"
                          onClick={() => onRemoveItem(item.product.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className="font-semibold text-forest-green text-sm">
                        ₹{(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="px-6 py-4 border-t border-border space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-bold text-near-black text-lg font-heading">
                  ₹{totalPrice.toFixed(2)}
                </span>
              </div>
              <Separator />
              <Button
                className="w-full bg-forest-green hover:bg-forest-green/90 text-white font-semibold py-3"
                onClick={handlePlaceOrder}
              >
                Place Order — ₹{totalPrice.toFixed(2)}
              </Button>
              <Button
                variant="ghost"
                className="w-full text-muted-foreground hover:text-destructive"
                onClick={onClearCart}
              >
                Clear Cart
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
