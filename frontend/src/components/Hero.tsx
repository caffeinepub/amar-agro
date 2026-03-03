interface HeroProps {
  onShopNow: () => void;
}

export default function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative min-h-[520px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/hero-banner.dim_1400x600.png')",
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-near-black/60" />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="mb-4">
          <img
            src="/assets/generated/amar-agro-logo.dim_256x256.png"
            alt="Amar Agro Logo"
            className="w-20 h-20 md:w-24 md:h-24 mx-auto rounded-full object-cover border-4 border-golden-wheat shadow-xl"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>

        <h1 className="font-heading text-4xl md:text-6xl font-bold mb-2 drop-shadow-lg">
          Amar Agro
        </h1>
        <p className="text-golden-wheat font-heading text-xl md:text-2xl mb-2 font-semibold">
          અમર એગ્રો
        </p>
        <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Premium Agricultural Products for Modern Farmers
          <br />
          <span className="text-base opacity-75">Botad, Gujarat — Trusted Since Years</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onShopNow}
            className="bg-forest-green hover:bg-forest-green/90 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            🛒 Shop Now
          </button>
          <button
            onClick={onShopNow}
            className="bg-golden-wheat hover:bg-golden-wheat/90 text-near-black font-semibold px-8 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            📋 View Catalog
          </button>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-golden-wheat font-heading">500+</div>
            <div className="text-xs md:text-sm opacity-80">Products</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-golden-wheat font-heading">10K+</div>
            <div className="text-xs md:text-sm opacity-80">Farmers Served</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-golden-wheat font-heading">15+</div>
            <div className="text-xs md:text-sm opacity-80">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}
