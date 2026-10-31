import { useState } from "react";
import { Link, useRoute } from "wouter";
import { Plus, Minus, ArrowLeft, Heart, Check, ShieldCheck, Truck } from "lucide-react";
import { products } from "@/data/products";
import { useCart, type Product } from "@/context/CartContext";

export function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const { addToCart, openCheckout } = useCart();

  const product = products.find((p) => p.id === params?.id) || products[0];

  const [selectedSize, setSelectedSize] = useState<string>(
    product.details?.sizes?.[0] || "250 ml"
  );
  const [openAccordion, setOpenAccordion] = useState<string | null>("functions");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Recommendations: products other than current
  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const toggleAccordion = (key: string) => {
    setOpenAccordion(openAccordion === key ? null : key);
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#111110]">
      {/* Top back breadcrumb */}
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16 pt-8 pb-4">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#77746E] hover:text-[#111110] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Catalog
        </Link>
      </div>

      {/* Main Product Hero Grid (matching AADRE layout) */}
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Big Clean Product Studio Frame */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/5] sm:aspect-square w-full bg-[#EAE8E2]/65 flex items-center justify-center p-12 sm:p-20 relative">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-[85%] max-w-[85%] object-contain drop-shadow-xl"
              />
            </div>
          </div>

          {/* Right Column: Title, Price, Description, Size Selector, Action Buttons & Accordions */}
          <div className="lg:col-span-5 flex flex-col pt-2 lg:pt-6">
            <div className="flex items-start justify-between gap-4">
              <h1
                className="font-serif text-[28px] sm:text-[36px] font-normal leading-tight text-[#111110]"
                style={{ fontFamily: "Aquilaf, serif" }}
              >
                {product.name}
              </h1>
              <span className="font-serif text-[24px] sm:text-[28px] text-[#111110] whitespace-nowrap">
                ${product.price}
              </span>
            </div>

            {/* Sub-label */}
            <p className="mt-1 text-[11px] font-mono text-[#88857F] uppercase tracking-wider">
              {product.details?.sizes ? product.details.sizes.join(" / ") : "Atelier Edition"}
            </p>

            {/* Description Paragraph */}
            <p className="mt-6 text-[13px] leading-relaxed text-[#55534E] font-light">
              {product.description}
            </p>

            {/* Size Radio Selector */}
            {product.details?.sizes && (
              <div className="mt-8 flex items-center gap-6">
                {product.details.sizes.map((size) => (
                  <label
                    key={size}
                    className="flex items-center gap-2 text-xs text-[#222] cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="product-size"
                      value={size}
                      checked={selectedSize === size}
                      onChange={() => setSelectedSize(size)}
                      className="accent-[#111110] h-3.5 w-3.5 cursor-pointer"
                    />
                    <span className="tracking-wide">{size}</span>
                  </label>
                ))}
              </div>
            )}

            {/* Action Buttons: Add to Cart & Add to Wishlist */}
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="w-full sm:flex-1 py-4 bg-[#111110] text-[#FAFAF8] text-[11px] font-medium uppercase tracking-[0.2em] transition-all hover:bg-black/85 flex items-center justify-center gap-2"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" /> Added to Cart
                  </>
                ) : (
                  "Add to Cart"
                )}
              </button>

              <button
                type="button"
                onClick={() => openCheckout(product)}
                className="w-full sm:flex-1 py-4 border border-[#CCC] bg-transparent text-[#111110] text-[11px] font-medium uppercase tracking-[0.2em] transition-all hover:border-[#111110] flex items-center justify-center gap-2"
              >
                Buy Now
              </button>
            </div>

            {/* Minimal Accordion List matching AADRE (Functions, Dosage, Payment & Delivery) */}
            <div className="mt-12 border-t border-[#E5E2DA] divide-y divide-[#E5E2DA]">
              {/* Accordion: Functions */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => toggleAccordion("functions")}
                  className="flex w-full items-center justify-between text-left text-xs uppercase tracking-wider font-medium text-[#111110]"
                >
                  <span>Functions</span>
                  <Plus
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      openAccordion === "functions" ? "rotate-45" : ""
                    }`}
                  />
                </button>
                {openAccordion === "functions" && (
                  <p className="mt-3 text-xs leading-relaxed text-[#66635D] font-light">
                    {product.details?.functions || product.description}
                  </p>
                )}
              </div>

              {/* Accordion: Dosage */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => toggleAccordion("dosage")}
                  className="flex w-full items-center justify-between text-left text-xs uppercase tracking-wider font-medium text-[#111110]"
                >
                  <span>Dosage</span>
                  <Plus
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      openAccordion === "dosage" ? "rotate-45" : ""
                    }`}
                  />
                </button>
                {openAccordion === "dosage" && (
                  <p className="mt-3 text-xs leading-relaxed text-[#66635D] font-light">
                    {product.details?.dosage || "Apply a small amount evenly as needed."}
                  </p>
                )}
              </div>

              {/* Accordion: Payment & Delivery */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => toggleAccordion("payment")}
                  className="flex w-full items-center justify-between text-left text-xs uppercase tracking-wider font-medium text-[#111110]"
                >
                  <span>Payment &amp; Delivery</span>
                  <Plus
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      openAccordion === "payment" ? "rotate-45" : ""
                    }`}
                  />
                </button>
                {openAccordion === "payment" && (
                  <p className="mt-3 text-xs leading-relaxed text-[#66635D] font-light">
                    {product.details?.paymentAndDelivery ||
                      "Orders shipped within 24 hours. Free Canadian shipping over $100."}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Second Row: Texture Drop / Swatch on Left + Detailed Formula Specs on Right */}
        <div className="mt-20 pt-16 border-t border-[#E5E2DA] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Minimal clean swatch graphic frame */}
          <div className="lg:col-span-7 flex items-center justify-center p-12 bg-[#F3F1EC]/60 aspect-[16/10]">
            <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-white/70 shadow-inner flex items-center justify-center p-6 border border-white">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-tr from-[#E5DEC9] to-white opacity-85 blur-[1px] shadow-sm transform -rotate-12" />
              <span className="absolute text-[10px] uppercase font-mono tracking-widest text-[#88857F]">
                Formula Swatch
              </span>
            </div>
          </div>

          {/* Right Column: How to Use + Active Ingredients + Texture + Aroma Specs */}
          <div className="lg:col-span-5 space-y-8 text-xs">
            {/* How to use */}
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#88857F] font-semibold mb-2">
                How to Use
              </p>
              <p className="text-[#55534E] leading-relaxed font-light">
                {product.details?.howToUse ||
                  "Apply to clean, primed skin using gentle upward motions."}
              </p>
            </div>

            {/* Active Ingredients Table */}
            {product.details?.activeIngredients && (
              <div className="border-t border-[#E5E2DA] pt-4">
                <p className="text-[10px] uppercase tracking-widest text-[#88857F] font-semibold mb-3">
                  Active Ingredients
                </p>
                <div className="space-y-1.5">
                  {product.details.activeIngredients.map((ing) => (
                    <div key={ing.label} className="grid grid-cols-2 gap-4 text-[#55534E]">
                      <span className="font-medium text-[#222]">{ing.label}</span>
                      <span className="text-[#77746E] font-light">{ing.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Texture */}
            {product.details?.texture && (
              <div className="border-t border-[#E5E2DA] pt-4 grid grid-cols-2 gap-4">
                <span className="text-[10px] uppercase tracking-widest text-[#88857F] font-semibold">
                  Texture
                </span>
                <span className="text-[#444] font-light">{product.details.texture}</span>
              </div>
            )}

            {/* Aroma */}
            {product.details?.aroma && (
              <div className="border-t border-[#E5E2DA] pt-4 grid grid-cols-2 gap-4">
                <span className="text-[10px] uppercase tracking-widest text-[#88857F] font-semibold">
                  Aroma
                </span>
                <span className="text-[#444] font-light">{product.details.aroma}</span>
              </div>
            )}
          </div>
        </div>

        {/* Third Row: "See also" Carousel / Grid (matching AADRE bottom section) */}
        <div className="mt-28 pt-16 border-t border-[#E5E2DA]">
          <h2
            className="font-serif text-[32px] sm:text-[40px] font-normal text-[#111110] mb-10"
            style={{ fontFamily: "Aquilaf, serif" }}
          >
            See also
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((rel) => (
              <Link key={rel.id} href={`/product/${rel.id}`} className="group block">
                <div className="aspect-square w-full bg-[#EAE8E2]/60 overflow-hidden flex items-center justify-center p-8 transition-colors group-hover:bg-[#EAE8E2]/90">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="max-h-[80%] max-w-[80%] object-contain drop-shadow-md transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="text-xs uppercase tracking-wider font-medium text-[#111110] group-hover:underline underline-offset-4">
                      {rel.name}
                    </h3>
                    <p className="text-[10px] text-[#77746E] font-mono mt-0.5">
                      {rel.details?.sizes ? rel.details.sizes[0] : "Standard size"}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#111110]">${rel.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;

