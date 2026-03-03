import { Leaf, Phone, Mail, MapPin, Heart } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "amar-agro"
  );

  return (
    <footer id="contact" className="bg-near-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-golden-wheat">
                <img
                  src="/assets/generated/amar-agro-logo.dim_256x256.png"
                  alt="Amar Agro"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                  }}
                />
              </div>
              <div>
                <div className="font-heading font-bold text-lg text-white">Amar Agro</div>
                <div className="text-xs text-golden-wheat">અમર એગ્રો</div>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              Your trusted partner for premium agricultural products. Serving farmers across Gujarat with quality seeds, fertilizers, and tools.
            </p>
            <div className="flex items-center gap-2 text-golden-wheat">
              <Leaf className="h-4 w-4" />
              <span className="text-sm font-medium">Certified Quality Products</span>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-heading font-semibold text-golden-wheat mb-4">Categories</h3>
            <ul className="space-y-2">
              {["Seeds", "Fertilizers", "Pesticides", "Tools", "Grains"].map((cat) => (
                <li key={cat}>
                  <a
                    href="/#products"
                    className="text-sm text-white/70 hover:text-golden-wheat transition-colors"
                  >
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading font-semibold text-golden-wheat mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-sm text-white/70 hover:text-golden-wheat transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/#products" className="text-sm text-white/70 hover:text-golden-wheat transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#contact" className="text-sm text-white/70 hover:text-golden-wheat transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/admin" className="text-sm text-white/70 hover:text-golden-wheat transition-colors">
                  Admin Panel
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-golden-wheat mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-golden-wheat mt-0.5 flex-shrink-0" />
                <a
                  href="tel:9979050060"
                  className="text-sm text-white/70 hover:text-golden-wheat transition-colors"
                >
                  9979050060
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-golden-wheat mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:amaragrobotad@yahoo.in"
                  className="text-sm text-white/70 hover:text-golden-wheat transition-colors break-all"
                >
                  amaragrobotad@yahoo.in
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-golden-wheat mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/70">
                  Botad, Gujarat — 364710
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/50">
            © {year} Amar Agro. All rights reserved.
          </p>
          <p className="text-xs text-white/50 flex items-center gap-1">
            Built with{" "}
            <Heart className="h-3 w-3 text-golden-wheat fill-golden-wheat" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-golden-wheat hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
