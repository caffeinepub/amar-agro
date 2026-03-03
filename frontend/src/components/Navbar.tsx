import { useState } from "react";
import { ShoppingCart, Menu, X, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface NavbarProps {
  cartItemCount: number;
  onCartClick: () => void;
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
  { label: "Seeds", href: "/#products" },
  { label: "Fertilizers", href: "/#products" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ cartItemCount, onCartClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-forest-green shadow-sm flex-shrink-0">
              <img
                src="/assets/generated/amar-agro-logo.dim_400x400.png"
                alt="Amar Agro"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = '<div class="w-full h-full bg-forest-green flex items-center justify-center"><span class="text-white text-xs font-bold">AA</span></div>';
                  }
                }}
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-heading font-bold text-near-black text-lg leading-none group-hover:text-forest-green transition-colors">
                Amar Agro
              </span>
              <span className="text-xs text-muted-foreground">Botad, Gujarat</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-foreground hover:text-forest-green transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={onCartClick}
              aria-label={`Cart (${cartItemCount} items)`}
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-forest-green text-white border-0">
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </Badge>
              )}
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block px-2 py-2 text-sm font-medium text-foreground hover:text-forest-green hover:bg-muted rounded-md transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-border mt-2">
              <a
                href="/admin"
                className="flex items-center gap-2 px-2 py-2 text-sm text-muted-foreground hover:text-forest-green transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                <Leaf className="h-4 w-4" />
                Admin Panel
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
